// Mess · review.js · Review: a private part of Practise where someone Sofia invited reads questions that aren't checked yet, and Sofia's side of it.
// Fetched only by a browser that has opened a private link (boot.js), so a student never loads it. The questions come from the server with a working
// link (worker/review.js) and are in no file here. Design: the project's own plan for it, drawn from Practise's own pages. Styles: review.css.
// The link is /app/#review=<code>: what follows a # is never sent, and it is taken off the address at once. Sofia's side is /app/#review-desk.
// Kept on this device: the code, and what the server hasn't taken yet. Everything else is on the server, as Help says.
// Reg (pets.js) says one line on the first page, never beside a question. Nothing here says or hints that anyone has checked anything.
{ const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'js/review.css'; document.head.append(l); }
const RVK = { code: 'mess-review', own: 'mess-review-owner', work: 'mess-review-work' };
const rvGet = (k) => { try { return localStorage.getItem(RVK[k]) || ''; } catch (e) { return ''; } }, rvPut = (k, v) => { try { if (v) localStorage.setItem(RVK[k], v); else localStorage.removeItem(RVK[k]); } catch (e) { } };
const RV = { on: '', name: '', Q: [], ans: {}, did: {}, about: {}, an: 0, n: {}, due: {}, said: {}, q: null, edit: false, open: null, more: false, snap: '', grp: 0, desk: null, who: '', link: null, sure: '', nm: '', err: '' };
const RV_V = { good: 'Looks right', change: 'Change suggested', no: 'Shouldn’t be used' }, RV_LV = ['Too easy', 'About right', 'Too hard'], RV_ST = { new: 'With Sofia', check: 'Being checked against its source', live: 'In Mess now', no: 'Not this time' };
const RV_ROLES = ['Medical graduate, not working as a doctor now', 'Foundation doctor', 'Resident doctor, after foundation', 'GP', 'Consultant', 'Another health professional'];
const RV_IC = { pen: '<path d="M4 20h4L19 9l-4-4L4 16zM13 7l4 4"/>', tick: '<path d="m5 12.500 4.500 4.500L19 7.500"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>', go: '<path d="m9 5 7 7-7 7"/>', back: '<path d="m15 5-7 7 7 7"/>', play: '<path d="M8 5v14l11-7z"/>', mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>', q: '<circle cx="12" cy="12" r="9"/><path d="M9.600 9.500a2.500 2.500 0 1 1 3.600 2.300c-.8.4-1.200.9-1.200 1.700M12 16.800v.2"/>', list: '<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.600"/><circle cx="8" cy="17" r="2.600"/>', paper: '<path d="M6 3h9l4 4v14H6zM14 3v5h5M9.500 13h6M9.500 17h4"/>', plus: '<path d="M12 5v14M5 12h14"/>', me: '<circle cx="12" cy="8" r="4"/><path d="M4.500 20a7.500 7.500 0 0 1 15 0"/>' };
const rvIc = (n, c) => `<svg viewBox="0 0 24 24" class="rvic${c ? ' ' + c : ''}" aria-hidden="true">${RV_IC[n]}</svg>`, rvN = (k, a, b) => k + ' ' + (k === 1 ? a : b), L5 = 'ABCDE';
WAY_IC.Review = RV_IC.pen; if (typeof LP_IC === 'object') LP_IC.Review = RV_IC.pen; if (typeof PH_IC === 'object') PH_IC.Review = RV_IC.pen; // the last two are only here on a computer, or a phone
 if (!PRAC_MODES.includes('Review')) PRAC_MODES.push('Review');

// ---------- the server
async function rvAsk(body, own) {
  const h = { 'content-type': 'application/json' }; h[own ? 'x-mess-owner' : 'x-mess-review'] = own ? rvGet('own') : rvGet('code');
  try { const r = await fetch('/api/review', { method: 'POST', headers: h, body: JSON.stringify(body), cache: 'no-store', ...inTime(20) }); const j = await r.json(); return j && typeof j === 'object' ? j : { ok: false, why: 'busy' }; } catch (e) { return { ok: false, why: 'offline' }; }
}
const RV_SAY = { link: 'This link isn’t working any more. Ask Sofia for a new one.', slow: 'Too many tries from here. Try again in an hour.', offline: 'Mess can’t reach your review. Check your connection.', busy: 'Mess can’t reach your review just now. Try again in a minute.', setup: 'Review isn’t switched on yet.' };
// What hasn't reached the server is kept here, under this link only, so a closed tab or no signal loses nothing.
const rvTag = () => rvGet('code').slice(0, 6), rvKeep = () => { const l = {}; for (const id of Object.keys(RV.due)) if (id !== 'about') l[id] = RV.ans[id]; rvPut('work', Object.keys(RV.due).length ? JSON.stringify({ tag: rvTag(), ans: l, ...(RV.due.about ? { about: RV.about } : {}) }) : ''); };
async function rvOpen() {
  const r = await rvAsk({ op: 'open' }); if (!r.ok) { RV.err = r.why; if (r.why === 'link') RV.Q = []; render(); return; }
  RV.err = ''; RV.name = String(r.name || ''); RV.Q = Array.isArray(r.set) ? r.set : []; RV.did = r.did || {}; RV.n = {}; const ans = r.ans || {}; for (const [id, a] of Object.entries(ans)) RV.n[id] = a.n;
  let w = {}; try { w = JSON.parse(rvGet('work') || '{}'); } catch (e) { } const mine = { ...(w.tag === rvTag() ? w.ans : {}) }; for (const id of Object.keys(RV.due)) if (id !== 'about') mine[id] = RV.ans[id];
  RV.ans = { ...ans }; for (const [id, a] of Object.entries(mine)) if (a && RV.Q.some(q => q.id === id)) { RV.ans[id] = rvBoth(a, ans[id]); rvSoon(id); }
  const ab = r.about || {}; RV.an = ab.n || 0; if (!RV.due.about) { RV.about = w.tag === rvTag() && w.about ? { ...ab, ...w.about } : { ...ab }; if (w.tag === rvTag() && w.about) rvSoon('about'); }
  if (!petFound().includes('reg')) { db.pet = Object.assign({}, db.pet && typeof db.pet === 'object' ? db.pet : { on: false }, { found: [...petFound(), 'reg'] }); save(); } // Reg is theirs from the start
  RV.on = 'yes'; render();
}
// Two devices: the other one's save wins where both said something, and nothing only said here is lost.
const rvBoth = (mine, theirs) => { if (!theirs) return mine; const r = { ...mine, ...theirs, ed: { ...(mine.ed || {}), ...(theirs.ed || {}) } }; if (!Object.keys(r.ed).length) delete r.ed; return r; };
const rvWait = {}, rvBusy = {};
function rvSoon(id) { RV.due[id] = 1; rvKeep(); clearTimeout(rvWait[id]); rvWait[id] = setTimeout(() => rvPush(id), 700); }
async function rvPush(id) {
  if (rvBusy[id]) { clearTimeout(rvWait[id]); rvWait[id] = setTimeout(() => rvPush(id), 400); return; } rvBusy[id] = 1; const about = id === 'about', q = !about && RV.Q.find(x => x.id === id), sent = JSON.stringify(about ? RV.about : RV.ans[id]);
  const r = !about && !q ? { ok: false, why: 'words' } : await rvAsk(about ? { op: 'about', n: RV.an, r: RV.about } : { op: 'save', q: id, h: q.h, n: RV.n[id] || 0, r: RV.ans[id] }); rvBusy[id] = 0;
  if (r.ok) { if (about) RV.an = r.n; else { RV.n[id] = r.n; RV.ans[id].at = Date.now(); } if (sent === JSON.stringify(about ? { ...RV.about } : (({ at, ...x }) => x)(RV.ans[id])) || about || !rvTyping()) { if (rvSame(sent, about ? RV.about : RV.ans[id])) delete RV.due[id]; else { rvSoon(id); return; } } else { rvSoon(id); return; } rvKeep(); if (!RV.edit) rvMore(); return; }
  if (r.why === 'newer') { const now = r.now || {}; if (about) { RV.an = now.n || 0; RV.about = { ...RV.about, ...now }; } else { RV.n[id] = now.n || 0; RV.ans[id] = rvBoth(RV.ans[id] || {}, now); } delete RV.due[id]; rvKeep(); RV.said[id] = 'Another device saved this one first, so that’s what you see.'; if (!rvTyping()) render(); return; }
  if (r.why === 'words') { delete RV.due[id]; rvKeep(); toast('That question has changed since you opened it. Here it is again.'); rvOpen(); return; }
  if (r.why === 'link') { RV.err = 'link'; render(); return; }
  clearTimeout(rvWait[id]); rvWait[id] = setTimeout(() => rvPush(id), 15000); if (!RV.off) { RV.off = true; toast('Saved on this device. It goes to Sofia when you’re back online.'); setTimeout(() => { RV.off = false; }, 60000); }
}
const rvPlain = (x) => { const { at, n, h, was, dr, ...r } = x || {}; return JSON.stringify(r); }, rvSame = (a, b) => rvPlain(JSON.parse(a)) === rvPlain(b);
const rvTyping = () => { const a = document.activeElement; return !!a && /^rv-/.test(a.id || ''); };
addEventListener('online', () => { for (const id of Object.keys(RV.due)) rvPush(id); }); addEventListener('pagehide', () => { if (RV.on) rvKeep(); });
// the second ten arrive once the first are done
function rvMore() { if (RV.Q.length === 10 && RV.Q.every(q => rvR(q).v) && !Object.keys(RV.due).length && !RV.asked) { RV.asked = true; rvOpen(); } }

// ---------- what has been said
const rvR = (q) => RV.ans[q.id] || {}, rvA = (id) => RV.ans[id] = RV.ans[id] || {}, rvSet = () => RV.Q.slice(RV.grp * 10, RV.grp * 10 + 10), rvDone = () => rvSet().filter(q => rvR(q).v), rvAll = () => RV.Q.filter(q => rvR(q).v), rvNext = () => rvSet().findIndex(q => !rvR(q).v);
const rvTold = (x) => !!(Object.keys(x.ed || {}).length || (x.note || '').trim() || (x.src || '').trim() || x.key != null || x.v === 'change' || x.v === 'no'), rvSent = () => RV.Q.filter(q => rvR(q).v && rvTold(rvR(q)));
const rvSt = (did, a) => did ? did.st === 'no' && a && a.at > did.at ? 'new' : RV_ST[did.st] ? did.st : 'new' : 'new', rvOf = (q) => rvSt(RV.did[q.id], rvR(q)), rvNo = (q) => RV.Q.indexOf(q) % 10 + 1;
const rvOrig = (q, k) => k === 'stem' || k === 'task' || k === 'idea' ? q[k] : k[0] === 'o' ? q.opts[+k[1]].t : q.opts[+k[1]].w;
const rvPart = (k) => ({ stem: 'The case', task: 'The question', idea: 'Why the answer is right' })[k] || (k[0] === 'o' ? 'Answer ' : 'Why not ') + L5[+k[1]];
// word by word, what went and what came
function rvDiff(a, b) {
  const x = a.split(/(\s+)/), y = b.split(/(\s+)/), n = x.length, m = y.length; if (n * m > 4e6) return `<del>${esc(a)}</del> <ins>${esc(b)}</ins>`; const t = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) t[i][j] = x[i] === y[j] ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1]);
  let o = '', d = '', s = '', i = 0, j = 0; const out = () => { if (d.trim()) o += `<del>${esc(d.trim())}</del>${s.trim() ? ' ' : /\s$/.test(d) ? ' ' : ''}`; if (s.trim()) o += `<ins>${esc(s.trim())}</ins>${/\s$/.test(s) ? ' ' : ''}`; d = s = ''; };
  while (i < n || j < m) if (i < n && j < m && x[i] === y[j]) { if (/^\s+$/.test(x[i]) && (d || s)) { d += x[i]; s += x[i]; } else { out(); o += esc(x[i]); } i++; j++; } else if (j >= m || i < n && t[i + 1][j] >= t[i][j + 1]) d += x[i++]; else s += y[j++];
  out(); return o;
}

// ---------- Reg, first page only
const RV_REG = {
  start: ['Ten in. Nobody overreact.', 'Ten in. I’ve cleared my schedule. It was clear.', 'Ten waiting. Start anywhere. Start at one.', 'Ten in. I brought the clipboard.'],
  left: ['{n} left. Steady. That’s the whole job.', '{n} left. No one’s timing you. I checked.', '{n} left. They’ll keep.', '{n} left. The clipboard is pleased.'],
  all: ['All ten. No fuss. That’s how I like it.', 'All ten. I’ve run out of boxes to tick.', 'All ten. Take the rest of the day. I’ve signed it off.', 'All ten. I’d clap, but it’s a clipboard.'],
  with: ['Sofia has your {n}. I’m supervising from here.', 'Sofia has your {n}. I’ve asked nicely. Once.', 'Sofia has your {n}. It’s out of my hands. I dislike that.', 'Sofia has your {n}. We wait. I’m good at that.'],
  live: ['One of yours went in. I’ve allowed it.', 'One of yours went in. I’ve made a note. A good one.', 'One of yours went in. That’s getting underlined.', 'One of yours went in. I nodded.'],
  no: ['One didn’t go in. Sofia’s said why. Stay calm.', 'One didn’t go in. The reason’s below.', 'One was turned down. Sofia’s said why. Nobody shout.', 'One didn’t go in. It happens. Sofia’s note is below.']
};
const rvTurn = {}; // one line a visit for each state, in turn from visit to visit
function rvLine() {
  const d = rvDone().length, s = rvSent(), by = s.filter(q => /^(new|check)$/.test(rvOf(q))).length, last = s.filter(q => /^(live|no)$/.test(rvOf(q))).sort((a, b) => RV.did[b.id].at - RV.did[a.id].at)[0];
  const k = last ? rvOf(last) : d === 10 ? by ? 'with' : 'all' : d ? 'left' : 'start'; if (rvTurn[k] === undefined) { let n = 0; try { n = +localStorage.getItem('mess-review-reg-' + k) || 0; localStorage.setItem('mess-review-reg-' + k, (n + 1) % 4); } catch (e) { } rvTurn[k] = n % 4; }
  return RV_REG[k][rvTurn[k]].replace('{n}', k === 'with' ? by === 1 ? 'change' : rvN(by, 'change', 'changes') : 10 - d);
}
const rvReg = (m) => `<img class="pet" src="${petArt('reg', m, '')}" width="42" height="47" alt="" aria-hidden="true" draggable="false">`;

// ---------- the first page
const rvStrip = (cur, big) => `<div class="bustrip${big ? ' bubig' : ''}" aria-hidden="true">${rvSet().map((q, i) => { const v = rvR(q).v; return `<i class="${i === cur ? 'now ' : ''}${v === 'good' ? 'rv-ok' : v === 'change' ? 'bu-back' : v ? 'bu-mix' : 'bu-new'}">${v ? rvIc({ good: 'tick', change: 'pen', no: 'x' }[v]) : i + 1}</i>`; }).join('')}</div>`;
const rvRow = (i, name, detail, a, v) => pRow({ svg: rvIc(i), name, detail, a, v: v == null ? '' : v }); // a row of the shared list (parts.js), which does the escaping
const rvHi = () => { const h = new Date().getHours(); return h < 5 ? 'Still up' : h < 12 ? 'Morning' : h < 18 ? 'Afternoon' : 'Evening'; };
function rvHome() {
  if (!RV.Q.length) return RV.err ? `<h1>Review</h1><p role="status">${esc(RV_SAY[RV.err] || RV_SAY.busy)}</p>${RV.err === 'link' ? '<button class="btn" data-a="rvforget">Take Review off this device</button>' : '<button class="btn pri" data-a="rvagain">Try again</button>'}` : '<h1>Review</h1><p class="m" role="status">Getting your questions…</p>';
  const d = rvDone().length, s = rvSent(), i = rvNext(), more = RV.Q.length > 10 && !RV.grp;
  const card = i >= 0 ? `<div class="bustart lqgo rvgo"><h1>${d ? rvN(10 - d, 'question', 'questions') + ' left' : RV.grp ? '10 more to check' : '10 questions to check'}</h1><p class="m buabout">${RV.grp ? 'Only if you feel like it.' : 'The hard ones, first.'} <button class="tlink" data-a="rvwhat">Not checked yet</button></p>${rvStrip(i, 1)}<div class="row"><button class="btn pri big" data-a="rvq" data-v="${i}">${d ? 'Carry on' : 'Start'}</button></div></div>`
    : `<div class="bustart lqgo rvgo"><h1>That’s all ten. Thank you, ${esc(RV.name)}.</h1><p class="m buabout">You can still go back and change any of them.</p>${rvStrip(-1, 1)}${more ? '<div class="row"><button class="btn big" data-a="rvgrp" data-v="1">Ten more, if you like</button></div>' : ''}</div>`;
  return `<div class="rvhi">${rvReg('hello')}<div><h1>${rvHi()}, ${esc(RV.name)}.</h1><p class="m">${esc(rvLine())}</p></div></div>${RV.err ? `<p class="s m" role="status">${esc(RV_SAY[RV.err] || RV_SAY.busy)} What you do is kept on this device.</p>` : ''}${card}
  ${s.length ? `<h2 class="rvh">What came of your suggestions</h2>${pList(s.map(q => { const st = rvOf(q), re = ((RV.did[q.id] || {}).reply || '').trim(); return rvRow({ new: 'mail', check: 'q', live: 'tick', no: 'back' }[st], q.topic + ', question ' + rvNo(q), RV_ST[st] + (re ? '. Sofia: “' + re + '”' : ''), 'rvsee', q.id); }))}` : ''}
  <h2 class="rvh">Yours</h2>${pList([...(rvAll().length ? [rvRow('list', 'All your questions', '', 'rvsheet', 'all'), rvRow('paper', 'Record for your portfolio', rvN(rvAll().length, 'question', 'questions') + ' reviewed so far', 'rvsheet', 'paper')] : [rvRow('paper', 'Record for your portfolio', 'Fills in as you go', 'rvsheet', 'paper')]), rvRow('plus', 'Something missing from Mess?', (RV.about.gap || '').trim() ? 'Saved' : '', 'rvsheet', 'gap'), rvRow('me', 'About you', RV.about.role ? RV.about.role : 'Only Sofia sees this', 'rvsheet', 'about')])}`;
}

// ---------- one question: Practise's own page, then its lines open up
const rvWords = (q, k) => { const x = (rvR(q).ed || {})[k]; return x == null ? esc(rvOrig(q, k)) : rvDiff(rvOrig(q, k), x); };
const rvBox = (q, k) => { const x = rvR(q); return `<div class="rved"><label class="s m" for="rv-ed">${rvPart(k)}</label><textarea class="f" id="rv-ed" data-k="${k}" maxlength="2000" rows="${k[0] === 'o' || k === 'task' ? 2 : k === 'stem' ? 6 : 4}">${esc((x.dr || {})[k] ?? (x.ed || {})[k] ?? rvOrig(q, k))}</textarea><div class="row"><button class="btn sm pri" data-a="rvkeep">Done</button><button class="tlink s" data-a="rvputback">Put it back</button></div></div>`; };
const rvLn = (q, k, html) => !RV.edit || !rvOrig(q, k) ? html : RV.open === k ? rvBox(q, k) : `<button class="rvl" data-a="rvline" data-v="${k}" aria-label="Reword: ${esc(rvPart(k))}">${html}${rvIc('pen', 'rvp')}</button>`;
function rvParts() {
  const q = rvSet()[RV.q], x = rvR(q), ans = x.pick != null || x.saw || !!x.v, ed = RV.edit;
  const tb = q.data ? `<table class="qxt"><thead><tr><th>Test</th><th>Result</th><th>Normal</th></tr></thead><tbody>${q.data.map(r => `<tr${r.flag ? ' class="off"' : ''}><th>${esc(r.test)}</th><td><span class="qxv">${esc(r.value)} <small>${esc(r.unit)}</small></span>${r.flag ? ` <span class="qxf">${esc(r.flag)}</span>` : ''}</td><td class="qxn">${esc(r.normal)}</td></tr>`).join('')}</tbody></table>` : '';
  const stem = rvLn(q, 'stem', `<h1 class="rvstem">${rvWords(q, 'stem')}</h1>`) + tb + rvLn(q, 'task', `<p class="qtask">${rvWords(q, 'task')}</p>`);
  const opts = q.opts.map((o, i) => ed && RV.open === 'o' + i ? rvBox(q, 'o' + i) : `<button class="opt ${ans && i === q.key ? 'ok' : ''} ${ans && i === x.pick && i !== q.key ? 'no' : ''}${ed ? ' rvo' : ''}" data-a="${ed ? 'rvline' : 'rvpick'}" data-v="${ed ? 'o' + i : i}"${ans && !ed ? ' aria-disabled="true"' : ''}${ans ? ` aria-label="${L5[i]}. ${esc(o.t)}${i === q.key ? '. The draft’s answer' : i === x.pick ? '. Your answer' : ''}"` : ''}>${L5[i]}. ${rvWords(q, 'o' + i)}${ed ? rvIc('pen', 'rvp') : ''}</button>`).join('');
  const why = !ans ? '' : `<div class="card rvwhy">${rvLn(q, 'idea', `<p><b class="whyok">Why ${L5[q.key]} is right:</b> ${rvWords(q, 'idea')}</p>`)}${q.opts.map((o, i) => i === q.key || !o.w ? '' : rvLn(q, 'w' + i, `<p class="s"><b>Why not ${L5[i]}:</b> ${rvWords(q, 'w' + i)}</p>`)).join('')}</div><details class="rvsrc"><summary class="tlink">Where it comes from</summary>${q.src.map(s => `<div class="autofix"><blockquote>${esc(s.q)}</blockquote><p class="s m">${/^https:\/\//.test(s.u || '') ? `<a href="${esc(s.u)}" target="_blank" rel="noopener noreferrer">${esc(s.s)}</a>` : esc(s.s)}</p></div>`).join('')}</details>`;
  const act_ = !ans ? '<p class="s rvskip"><button class="tlink" data-a="rvshow">Show me the answer</button></p>'
    : ed ? `<div class="rvmore"><label class="l" for="rv-note">Or just tell us</label><textarea class="f" id="rv-note" rows="2" maxlength="2000" placeholder="In your own words">${esc(x.note || '')}</textarea><details${x.lv != null || x.key != null || x.src || x.v === 'no' || RV.more ? ' open' : ''} id="rv-more"><summary class="tlink s">More</summary><div class="rvgrid"><label class="s" for="rv-key">The answer should be<select class="f" id="rv-key"><option value="">${L5[q.key]}, as it is</option>${q.opts.map((o, i) => i === q.key ? '' : `<option value="${i}"${x.key === i ? ' selected' : ''}>${L5[i]}. ${esc(o.t)}</option>`).join('')}</select></label><div><span class="s">For finals, it’s</span><div class="seg2" role="group" aria-label="How hard">${RV_LV.map((l, i) => `<button class="seg${x.lv === i ? ' on' : ''}" data-a="rvlv" data-v="${i}" aria-pressed="${x.lv === i}">${l}</button>`).join('')}</div></div><label class="s" for="rv-src">A source, if you have one<input class="f" id="rv-src" maxlength="300" value="${esc(x.src || '')}"></label><button class="tlink s" data-a="rvdrop">Don’t use this question at all</button></div></details></div><div class="row qnextr"><button class="btn pri" data-a="rvsend">Send</button><button class="btn" data-a="rvstop">Cancel</button></div>`
    : `<div class="row qnextr"><button class="btn pri" data-a="${x.v ? 'rvnext' : 'rvgood'}">${x.v ? rvNext() < 0 ? 'Back to Review' : 'Next question' : 'Looks right'}</button><button class="btn" data-a="rvedit">Change something</button></div>`;
  const said = RV.said[q.id] ? `<p class="s m" role="status">${esc(RV.said[q.id])}</p>` : '', told = x.v && !ed ? `<p class="s rvsaid">${rvIc({ good: 'tick', change: 'pen', no: 'x' }[x.v])}<span>${{ good: 'You said it looks right.', change: 'Your change is ' + { new: 'with Sofia', check: 'being checked against its source', live: 'in Mess now', no: 'not going in this time' }[rvOf(q)] + '.', no: 'You said not to use this one.' }[x.v]}${(x.note || '').trim() ? ' “' + esc(x.note.trim()) + '”' : ''}</span></p>` : '';
  return { stem, opts, why, act: act_, said: told + said };
}
// a draft that has passed its two checks since the set was made
const rvInMess = (id) => typeof ITEMS === 'object' && Object.values(ITEMS).some(t => (t.questions || []).some(q => q.id === id));
const rvMeta = () => `<div class="row qmeta s m" style="justify-content:space-between"><span>Question ${RV.q + 1} of 10</span>${rvInMess(rvSet()[RV.q].id) ? '<span class="buchip">In Mess now</span>' : '<button class="buchip bu-new" data-a="rvwhat" aria-haspopup="dialog"><span>Not checked yet</span></button>'}</div>`;
function rvPage() {
  const p = rvParts(), k = 'rv' + rvSet()[RV.q].id;
  if (isPhone()) return `<section class="pane3 rvq"><div class="row qtop"><button class="m s rvback" data-a="rvhome">← Review</button></div>${rvStrip(RV.q)}<section class="c3">${rvMeta()}<div class="rdable">${p.stem}${p.opts}${p.said}${p.why}</div>${p.act}</section></section>`;
  return `<div class="lpg lp-prac lp-q rvq"><header class="lphead"><button class="lpshut" data-a="rvhome" aria-label="Back to Review" title="Back to Review">${rvIc('back')}</button><div class="lqmid">${rvStrip(RV.q)}${rvMeta()}</div><div class="lpacts"><span class="lhslot" id="lhslot" hidden></span></div></header><div class="lpone"><section class="pane3 lppane"><section class="c3"><div class="lql" data-keep="${k}l"><div class="rdable">${p.stem}${p.why}</div></div><div class="lqr rdable" data-keep="${k}r">${p.opts}${p.said}${p.act}</div></section></section></div></div>`;
}

// ---------- Sofia's side
const rvPerson = () => (RV.desk.people.find(p => p.id === RV.who) || RV.desk.people[0]);
async function rvDesk() { const r = await rvAsk({ op: 'desk' }, true); if (!r.ok) { RV.desk = null; RV.err = r.why; if (r.why === 'link') rvPut('own', ''); } else { RV.err = ''; RV.desk = r; } render(); }
function rvOwner() {
  if (!RV.desk) {
    if (RV.err === 'setup') return `<h1>Switch Review on</h1><p>Once, on a computer:</p><ol class="rvsteps"><li><button class="btn sm" data-a="rvmakecode">${RV.nm ? 'Copy it again' : 'Make my code'}</button>${RV.nm ? ' <b>Copied.</b> Save it in your password manager too.' : ''}</li><li>Open <a href="https://dash.cloudflare.com/?to=/:account/workers/services/view/mess/production/settings" target="_blank" rel="noopener">Mess’s settings in Cloudflare ↗</a>, then Variables and Secrets, Add.</li><li>Type: Secret. Name: <b class="mono">REVIEW_OWNER</b>. Paste the code as its value, then Deploy.</li><li><button class="btn sm" data-a="rvagain">I’ve done that</button></li></ol>`;
    if (!rvGet('own') || RV.err === 'link') return `<h1>Your side of Review</h1>${RV.err === 'link' ? '<p role="status">That isn’t the code.</p>' : ''}<label class="s" for="rv-own">Your code</label><div class="row" style="flex-wrap:nowrap;max-width:460px"><input class="f grow" id="rv-own" type="password" autocomplete="current-password" data-enter="rvown"><button class="btn pri" data-a="rvown">Open</button></div><p class="s m">It stays on this device. No code yet? <button class="tlink" data-a="rvsetup">Make one</button></p>`;
    return RV.err ? `<h1>Your side of Review</h1><p role="status">${esc(RV_SAY[RV.err] || RV_SAY.busy)}</p><button class="btn pri" data-a="rvagain">Try again</button>` : '<h1>Your side of Review</h1><p class="m" role="status">Opening…</p>';
  }
  const P = RV.desk.people, p = rvPerson(), add = `<h2 class="rvh">${P.length ? 'Add another doctor' : 'Add a doctor'}</h2><div class="row" style="flex-wrap:nowrap;max-width:460px"><input class="f grow" id="rv-new" maxlength="40" aria-label="Their first name" placeholder="First name" data-enter="rvadd"><button class="btn" data-a="rvadd">Add</button></div>`;
  const link = RV.link ? `<div class="card rvlink" role="status"><p><b>${esc(RV.link.name)}’s private link.</b> It’s shown once, so copy it now. Send it only to them.</p><input class="f" id="rv-link" readonly value="${esc(RV.link.url)}" aria-label="The link"><div class="row"><button class="btn pri" data-a="rvcopy" data-v="link">${RV.link.done ? 'Copied ✓' : 'Copy this link'}</button>${RV.link.done ? '<button class="tlink s" data-a="rvlinkoff">Done</button>' : ''}</div></div>` : '';
  if (!p) return `<h1>Your side of Review</h1>${link}<p class="m">Nobody yet. Add someone and Mess makes them a private link.</p>${add}`;
  const S = RV.desk.set, no = (q) => S.indexOf(q) % 10 + 1, a = (q) => p.ans[q.id] || {}, rv = S.filter(q => a(q).v), told = rv.filter(q => rvTold(a(q))).sort((x, y) => (a(x).v === 'no' ? 0 : 1) - (a(y).v === 'no' ? 0 : 1)), good = rv.filter(q => !rvTold(a(q))), r = p.about || {}, nm = esc(p.name), day = (t) => new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' });
  return `<h1>From ${nm}</h1>${P.length > 1 ? `<select class="f rvwho" id="rv-who" aria-label="Which reviewer">${P.map(x => `<option value="${x.id}"${x === p ? ' selected' : ''}>${esc(x.name)}</option>`).join('')}</select>` : ''}${link}
  ${rv.length ? '' : `<p class="m">Nothing yet. ${p.seen ? nm + ' last opened it on ' + day(p.seen) + '.' : nm + ' hasn’t opened the link yet.'}</p>`}
  ${told.map(q => { const x = a(q), d = p.did[q.id], s = rvSt(d, x), re = RV.rep && RV.rep[p.id + q.id] !== undefined ? RV.rep[p.id + q.id] : (d || {}).reply || '', id = 'rv-rp-' + q.id; return `<div class="card rvitem"><p class="s m">${esc(q.topic)}, question ${no(q)} · ${s === 'new' ? 'Waiting for you' : RV_ST[s]}</p>${x.h && x.h !== q.h ? '<p class="s"><b>The question has changed since they read it.</b></p>' : ''}${x.v === 'no' ? '<p><b>Says don’t use this one.</b></p>' : ''}${x.key != null ? `<p><b>Says the answer is ${L5[x.key]}, not ${L5[q.key]}.</b> ${esc(q.opts[x.key].t)}</p>` : ''}${Object.keys(x.ed || {}).map(k => `<p><small class="m">${rvPart(k)}</small><br>${rvDiff((x.was || {})[k] || rvOrig(q, k), x.ed[k])}</p>`).join('')}${x.lv != null ? `<p>${RV_LV[x.lv]} for finals.</p>` : ''}${(x.note || '').trim() ? `<p>“${esc(x.note.trim())}”</p>` : ''}${(x.src || '').trim() ? `<p class="s m">Source: ${esc(x.src)}</p>` : ''}${s === 'live' ? '' : `<input class="f" id="${id}" maxlength="300" aria-label="Message to ${nm}" placeholder="Message to ${nm}, if you like" value="${esc(re)}"><div class="row">${s !== 'check' ? `<button class="btn pri" data-a="rvdid" data-v="check|${q.id}">Send for checking</button>` : ''}${s !== 'no' ? `<button class="btn" data-a="rvdid" data-v="no|${q.id}">Not this time</button>` : ''}${s !== 'new' ? `<button class="tlink s" data-a="rvdid" data-v="new|${q.id}">Undo</button>` : ''}</div>`}</div>`; }).join('')}
  ${good.length ? `<p class="m">Looks right: ${good.map(q => esc(q.topic) + ' ' + no(q)).join(', ')}.</p>` : ''}
  <h2 class="rvh">About ${nm}</h2><p>${esc(r.role || 'Role not filled in yet')}. ${r.spec ? 'Would like: ' + esc(r.spec) + '. ' : ''}${r.named ? 'Happy to be named' + (r.as ? ' as “' + esc(r.as) + '”' : '') : 'Hasn’t agreed to be named'}.</p>${(r.gap || '').trim() ? `<p>Missing from Mess: “${esc(r.gap.trim())}”</p>` : ''}
  <p class="s row" style="gap:16px">${p.off ? '<b>Their link is switched off.</b>' : p.over ? '<b>Their link ran out.</b>' : ''}<button class="tlink" data-a="rvrelink">${RV.sure === 'relink' ? 'The old link stops. Tap again' : 'New link'}</button><button class="tlink" data-a="rvswitch">${p.off ? 'Switch their link on' : 'Switch their link off'}</button><button class="tlink" data-a="rvremove">${RV.sure === 'remove' ? 'Tap again to delete all of it' : 'Delete ' + nm}</button></p>${add}`;
}

// ---------- sheets
let RV_BACK = null;
function rvSheet(t, body) { rvShut(); RV_BACK = document.activeElement; const d = document.createElement('div'); d.className = 'overlay'; d.id = 'rvsheet'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-labelledby', 'rvsh2'); d.innerHTML = `<div class="mbox phsheet rvbox"><div class="ihead"><h2 id="rvsh2" tabindex="-1">${t}</h2><button class="ib" data-a="rvshut" aria-label="Close">×</button></div>${body}</div>`; document.body.append(d); d.querySelector('h2').focus({ preventScroll: true }); }
function rvShut() { const d = document.getElementById('rvsheet'); if (!d) return false; d.remove(); if (RV_BACK && RV_BACK.isConnected) RV_BACK.focus({ preventScroll: true }); RV_BACK = null; return true; }
const rvPaper = () => { const d = rvAll(), r = RV.about, s = rvSent(), lv = s.filter(q => rvOf(q) === 'live').length; return 'Question review for Mess (messmed.co.uk), a free study hub for UK medical students\n\nReviewer: ' + RV.name + (r.role ? ', ' + r.role.toLowerCase().replace(/^gp$/, 'GP') : '') + '\nDate: ' + new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) + '\nReviewed ' + rvN(d.length, 'finals-level question', 'finals-level questions') + ': ' + [...new Set(d.map(q => q.topic))].join(', ') + '\nSuggested changes to ' + s.length + (lv ? ', of which ' + lv + ' now in Mess' : '') + '\n\nSofia Vidal, Mess'; };
const RV_SH = {
  what: () => rvSheet('Not checked yet', `<div class="rvhi">${rvReg('ask')}<p>These are drafts. Each line has its source, but the two checks every line in Mess goes through haven’t happened, so they aren’t in Mess yet.</p></div><p class="m">What you change comes to Sofia first. Then it’s checked against its source before it goes in.</p>`),
  all: () => rvSheet('All your questions', pList(RV.Q.map((q, i) => { const v = rvR(q).v; return i > 9 && !v && !RV.grp ? '' : rvRow(v ? { good: 'tick', change: 'pen', no: 'x' }[v] : 'q', v ? q.topic : 'Question ' + rvNo(q), v ? RV_V[v] : 'Not looked at yet', 'rvsee', q.id); }).filter(Boolean))),
  paper: () => rvSheet('Record for your portfolio', rvAll().length ? `<pre class="rvpre" id="rv-pre">${esc(rvPaper())}</pre><div class="row"><button class="btn pri" data-a="rvcopy" data-v="pre">Copy</button></div><p class="s m">Want it signed? Ask Sofia for a signed copy.</p>` : '<p>It fills in as you review: topics, dates and what you changed.</p>'),
  gap: () => rvSheet('Something missing from Mess?', `<textarea class="f" id="rv-gap" rows="5" maxlength="1500" aria-label="What’s missing" placeholder="Topics or questions you’d expect to see">${esc(RV.about.gap || '')}</textarea><div class="row" style="margin-top:12px"><button class="btn pri" data-a="rvshut">Done</button></div>`),
  about: () => { const r = RV.about; rvSheet('About you', `<div class="rvgrid"><label class="s" for="rv-role">What you do now<select class="f" id="rv-role"><option value="">Choose one</option>${RV_ROLES.map(x => `<option${r.role === x ? ' selected' : ''}>${x}</option>`).join('')}</select></label><label class="s" for="rv-spec">What you’d like to check<input class="f" id="rv-spec" maxlength="80" value="${esc(r.spec || '')}" placeholder="Intensive care, say"></label><label class="rvtick"><input type="checkbox" id="rv-named"${r.named ? ' checked' : ''}><span>Mess can thank me by name</span></label><label class="s" for="rv-as" id="rv-asb"${r.named ? '' : ' hidden'}>How it should say it<input class="f" id="rv-as" maxlength="80" value="${esc(r.as || '')}"></label></div><p class="s m">Only Sofia sees this. Your name stays off Mess unless you tick the box.</p><div class="row"><button class="btn pri" data-a="rvshut">Done</button><button class="tlink s" data-a="rvforget">Take Review off this device</button></div>`); }
};

// ---------- its place in Practise
const rvMine = () => ui.page === 'Practice' && ui.mode === 'Review' && !ui.prHome, rvIsDesk = () => RV.on === 'desk';
{ const base = practice; practice = function () {
  if (ui.mode !== 'Review' || ui.prHome || ui.ways) return base(); if (RV.q != null && !rvIsDesk() && rvSet()[RV.q]) return rvPage(); RV.q = null; const b = rvIsDesk() ? rvOwner() : rvHome();
  return isPhone() ? `<div class="phprac"><button class="phback" data-a="go" data-v="Practice">‹ Practise</button></div><div class="rvpage">${b}</div>` : `<div class="panes"><section class="pane3"><div class="rvpage">${b}</div></section></div>`;
}; }
wayExtra.push(['Review', 'Review', 'Your questions to check', () => rvIsDesk() ? 0 : RV.Q.length ? rvSet().length - rvDone().length : 0]);
if (typeof phNext === 'function') { const base = phNext; phNext = function () { const k = rvSet().length - rvDone().length, i = rvNext(); return rvIsDesk() || i < 0 || RV.grp ? base() : `<section class="phmain phgo1 mcard" aria-label="For you to check"><div><span><small>For you to check</small><b>${rvN(k, 'question', 'questions')}</b><small>The hard ones, not checked yet</small></span></div><button class="btn pri phplay" data-a="rvq" data-v="${i}" aria-label="Start checking">${rvIc('play')}</button></section>`; }; }
{ const base = routeNow; routeNow = function () { return rvMine() && RV.q != null ? 'practice-review-' + (RV.grp * 10 + RV.q + 1) : base(); }; }
{ const base = routeRead; routeRead = function (seg) { const m = /^practice-review(?:-(\d+))?$/.exec(slug(seg)); if (!m) return base(seg); ui.page = 'Practice'; ui.prHome = ui.ways = false; ui.mode = 'Review'; rvClose(); const n = +m[1] - 1; RV.q = null; if (n >= 0 && RV.Q[n]) { RV.grp = Math.floor(n / 10); RV.q = n % 10; } return true; }; }
{ const base = act.mode; act.mode = function (v) { RV.q = null; rvClose(); return base(v); }; }
const rvClose = () => { if (RV.edit) rvCancel(); RV.edit = false; RV.open = null; RV.more = false; };
function rvCancel() { const q = rvSet()[RV.q]; if (q) { const x = JSON.parse(RV.snap || '{}'); if (rvPlain(x) !== rvPlain(RV.ans[q.id])) { RV.ans[q.id] = x; rvSoon(q.id); } } }
const rvGo = (i) => { rvClose(); if (i != null && i >= 0 && RV.q != null) { const q = rvSet()[RV.q]; if (q) delete RV.said[q.id]; } RV.q = i == null || i < 0 ? null : +i; ui.page = 'Practice'; ui.prHome = ui.ways = false; ui.mode = 'Review'; render(); window.scrollTo(0, 0); for (const e of document.querySelectorAll('.rvq .lql,.rvq .lqr')) e.scrollTop = 0; const h = document.querySelector('.rvstem,.rvpage h1'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } };
const rvPaint = (sel) => { render(); const e = sel && document.querySelector(sel); if (e) e.focus({ preventScroll: true }); return e; };
// A line being reworded is taken in before anything else happens. Empty, it is refused.
function rvTake() { const t = document.getElementById('rv-ed'); if (!t || !RV.open) return true; const q = rvSet()[RV.q], x = rvA(q.id), k = RV.open, v = t.value.trim(); if (!v) { toast('Leave some words in, or say not to use it'); return false; } x.ed = x.ed || {}; if (v === rvOrig(q, k)) delete x.ed[k]; else x.ed[k] = v; if (!Object.keys(x.ed).length) delete x.ed; if (x.dr) delete x.dr[k]; RV.open = null; rvSoon(q.id); return true; }
const rvCopy = async (id) => { const e = document.getElementById(id), t = e.value || e.textContent; try { await navigator.clipboard.writeText(t); toast('Copied'); return true; } catch (x) { if (e.select) e.select(); else getSelection().selectAllChildren(e); toast('Selected, now copy it'); return false; } };
const rvSureOf = (k) => { if (RV.sure === k) { RV.sure = ''; return true; } RV.sure = k; render(); return false; }, rvLinkOf = (p, code) => { RV.link = { name: p, url: location.origin + routeDir() + '#review=' + code }; };
Object.assign(act, {
  rvhome: () => rvGo(null), rvq: (v) => rvGo(+v), rvgrp: (v) => { RV.grp = +v; rvGo(rvNext()); }, rvagain: () => { RV.err = ''; render(); return rvIsDesk() ? rvDesk() : rvOpen(); },
  rvsee: (v) => { rvShut(); const i = RV.Q.findIndex(q => q.id === v); if (i < 0) return; RV.grp = Math.floor(i / 10); rvGo(i % 10); },
  rvpick: (v) => { const q = rvSet()[RV.q], x = rvA(q.id); if (x.pick != null || x.saw || x.v) return; x.pick = +v; rvSoon(q.id); rvPaint('.rvq [data-a="rvgood"]'); }, rvshow: () => { const q = rvSet()[RV.q]; rvA(q.id).saw = true; rvSoon(q.id); rvPaint('.rvq [data-a="rvgood"]'); },
  rvgood: () => { const q = rvSet()[RV.q], x = rvA(q.id); x.v = 'good'; delete x.dr; rvSoon(q.id); act.rvnext(); },
  rvnext: () => { const l = rvSet(); let i = l.findIndex((q, j) => j > RV.q && !rvR(q).v); if (i < 0) i = rvNext(); rvGo(i); },
  rvedit: () => { const q = rvSet()[RV.q]; RV.snap = JSON.stringify(rvR(q)); RV.edit = true; rvPaint('#rv-note'); toast('Tap any line to reword it'); },
  rvstop: () => { rvClose(); rvPaint('.rvq [data-a="rvedit"]'); },
  rvline: (v) => { if (!rvTake()) return; const m = document.getElementById('rv-more'); RV.more = !!m && m.open; RV.open = v; const t = rvPaint('#rv-ed'); if (t) { t.setSelectionRange(t.value.length, t.value.length); t.scrollIntoView({ block: 'nearest' }); } },
  rvkeep: () => { const k = RV.open; if (rvTake()) rvPaint(`.rvq [data-v="${k}"]`); }, rvputback: () => { const q = rvSet()[RV.q], x = rvA(q.id), k = RV.open; if (x.ed) { delete x.ed[k]; if (!Object.keys(x.ed).length) delete x.ed; } if (x.dr) delete x.dr[k]; RV.open = null; rvSoon(q.id); rvPaint(`.rvq [data-v="${k}"]`); },
  rvlv: (v) => { const q = rvSet()[RV.q], x = rvA(q.id); if (x.lv === +v) delete x.lv; else x.lv = +v; RV.more = true; rvSoon(q.id); if (rvTake()) rvPaint(`[data-a="rvlv"][data-v="${v}"]`); },
  rvsend: () => { if (!rvTake()) return; const q = rvSet()[RV.q], x = rvA(q.id); if (!rvTold({ ...x, v: '' }) && x.lv == null) { toast('Tap a line to reword it, or tell us below'); return; } x.v = 'change'; delete x.dr; RV.edit = false; rvSoon(q.id); toast('Sent to Sofia'); act.rvnext(); },
  rvdrop: () => { if (!rvTake()) return; const q = rvSet()[RV.q], x = rvA(q.id); if (!(x.note || '').trim()) { toast('Say why above, in a few words'); const n = document.getElementById('rv-note'); if (n) n.focus(); return; } x.v = 'no'; delete x.dr; RV.edit = false; rvSoon(q.id); toast('Sent to Sofia'); act.rvnext(); },
  rvwhat: () => RV_SH.what(), rvsheet: (v) => RV_SH[v](), rvshut: () => { rvShut(); if (rvMine() && RV.q == null) render(); },
  rvforget: () => { const go_ = () => { rvPut('code', ''); rvPut('work', ''); location.replace(routeDir()); }; if (Object.keys(RV.due).length && RV.err !== 'link') { toast('Still sending your last words to Sofia. Try again in a moment.'); return; } go_(); },
  rvcopy: async (v) => { const ok = await rvCopy('rv-' + v); if (ok && v === 'link' && RV.link) { RV.link.done = true; render(); } }, rvlinkoff: () => { RV.link = null; render(); },
  // Sofia's side
  rvsetup: () => { RV.err = 'setup'; render(); }, rvmakecode: async () => { if (!RV.nm) RV.nm = [...crypto.getRandomValues(new Uint8Array(24))].map(x => (x % 36).toString(36)).join(''); let ok = true; try { await navigator.clipboard.writeText(RV.nm); } catch (e) { ok = false; } rvPut('own', RV.nm); if (!ok) rvSheet('Your code', `<input class="f mono" id="rv-code" readonly value="${RV.nm}" aria-label="Your code"><p class="s m">Copy it from here.</p>`); render(); },
  rvown: () => { const v = val('rv-own').trim(); if (!v) return; rvPut('own', v); RV.err = ''; render(); rvDesk(); },
  rvadd: async () => { const name = val('rv-new').trim(); if (!name) { const i = document.getElementById('rv-new'); if (i) i.focus(); return; } const r = await rvAsk({ op: 'make', name }, true); if (!r.ok) { toast(r.why === 'full' ? 'That’s as many reviewers as fit.' : RV_SAY[r.why] || RV_SAY.busy); return; } RV.who = r.id; rvLinkOf(name, r.code); await rvDesk(); const b = document.querySelector('.rvlink'); if (b) b.scrollIntoView({ block: 'nearest' }); },
  rvrelink: async () => { if (!rvSureOf('relink')) return; const p = rvPerson(), r = await rvAsk({ op: 'relink', id: p.id }, true); if (!r.ok) { toast(RV_SAY[r.why] || RV_SAY.busy); return; } rvLinkOf(p.name, r.code); rvDesk(); },
  rvswitch: async () => { const p = rvPerson(), r = await rvAsk({ op: 'switch', id: p.id, off: !p.off }, true); toast(r.ok ? r.off ? 'Their link is off. Nothing is deleted.' : 'Their link works again.' : RV_SAY[r.why] || RV_SAY.busy); rvDesk(); },
  rvremove: async () => { if (!rvSureOf('remove')) return; const p = rvPerson(), r = await rvAsk({ op: 'remove', id: p.id }, true); toast(r.ok ? 'Deleted, with everything they wrote.' : RV_SAY[r.why] || RV_SAY.busy); RV.who = ''; rvDesk(); },
  rvdid: async (v) => { const [st, q] = v.split('|'), p = rvPerson(), box = document.getElementById('rv-rp-' + q), reply = box ? box.value.trim() : ''; if (st === 'no' && !reply) { toast('Say why first, so they know'); if (box) box.focus(); return; } const r = await rvAsk({ op: 'did', id: p.id, q, st, reply }, true); if (!r.ok) { toast(RV_SAY[r.why] || RV_SAY.busy); return; } if (RV.rep) delete RV.rep[p.id + q]; toast(st === 'new' ? 'Back to waiting' : RV_ST[st]); rvDesk(); }
});
document.addEventListener('input', (e) => {
  const t = e.target, id = t.id || '', v = t.value; if (!id.startsWith('rv-')) return; if (id.startsWith('rv-rp-')) { (RV.rep = RV.rep || {})[rvPerson().id + id.slice(6)] = v; return; } if (id === 'rv-who') { RV.who = v; RV.sure = ''; render(); return; }
  if (['rv-gap', 'rv-role', 'rv-spec', 'rv-as'].includes(id)) { RV.about[id.slice(3)] = v; rvSoon('about'); return; } if (id === 'rv-named') { RV.about.named = t.checked; document.getElementById('rv-asb').hidden = !t.checked; rvSoon('about'); return; }
  const q = RV.edit && rvSet()[RV.q]; if (!q) return; const x = rvA(q.id); if (id === 'rv-ed') { (x.dr = x.dr || {})[t.dataset.k] = v; rvKeep(); } else if (id === 'rv-note' || id === 'rv-src') x[id.slice(3)] = v; else if (id === 'rv-key') { if (v === '') delete x.key; else x.key = +v; } else return; if (id !== 'rv-ed') rvSoon(q.id);
});
document.addEventListener('click', (e) => { if (e.target.id === 'rvsheet') act.rvshut(); if (RV.sure && !(e.target.closest && e.target.closest('[data-a="rvrelink"],[data-a="rvremove"]'))) RV.sure = ''; });
document.addEventListener('keydown', (e) => {
  const d = document.getElementById('rvsheet'); if (!d) return; if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); act.rvshut(); return; } if (e.key !== 'Tab') return;
  const l = [...d.querySelectorAll('button,input,select,textarea')].filter(x => x.offsetParent), i = l.indexOf(document.activeElement); if (e.shiftKey ? i <= 0 : i === l.length - 1) { e.preventDefault(); l[e.shiftKey ? l.length - 1 : 0].focus(); }
}, true);
// ---------- opening: straight there from the link, quietly otherwise
{ const from = window.MESS_REVIEW || '', at = /(?:^|\/)practice-review(?:-\d+)?$/.test(ui.rvAt || ''); RV.on = from === 'desk' || !rvGet('code') ? 'desk' : 'yes';
  if (from && !db.setupDone) { db.setupDone = db.startDone = true; save(); } if (from || at) { if (at) routeRead(ui.rvAt.split('/').pop()); else { ui.page = 'Practice'; ui.prHome = ui.ways = false; ui.mode = 'Review'; } render(); }
  if (rvIsDesk()) rvDesk(); else rvOpen().then(() => { if (at && RV.q == null && /-\d+$/.test(ui.rvAt)) { routeRead(ui.rvAt.split('/').pop()); render(); } }); }
