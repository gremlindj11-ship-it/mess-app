// Mess · seen.js · From placement to tonight (29 Dec 2026): a log used to be filed and nothing followed.
// After Save, one tap ("5 minutes on Asthma tonight") says yes, that is what it was about. Home then has it that evening: one step of the
// story, the first they haven't got to, then three questions on it. A week later, one more question. Then it is finished.
// Since 31 Dec 2026 (Sofia: "incorporate" it into Home) nobody has to tap: that evening the newest topic in today's notes is there by itself, with their own
// words as the reason (seenNotes). One a night, never a topic only offered or ruled out, up to three to choose from, one tap takes it off, one switch in Make it yours turns it off for good.
// The next morning, one question on it; ignored, it goes. Rules: knowledge/claude/your-day-31dec.md. Only topics with a finished story and questions.
// The same goes for results brought in from another question bank (How it’s going): the lowest one offers up to two of its conditions.
// Kept: db.seen = { topic: { on: the day it is for, w: 1 once the first part is done, s: 1 if it came from scores, m: the morning after, until its one question is done } }. db.seenSkip = { d, l }: what they took off, that day only. Only the topic's name and a day: no words from the log.
// Loaded just after Mess opens (boot.js). Used by logDone (logs.js), carryList (today.js) and lhFacts (home/lhfacts.js), which cope without it.
const SEEN_ASK = 3, SEEN_KEEP = 3, SEEN_BACK = 7; // questions the first evening · days it waits on Home · days until it comes back
const seenDay = (n = 0, h = 0) => { const d = new Date(Date.now() - h * 36e5); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const seenCan = (n) => TOPICS.has(n) && !TOPICS.get(n).mine && topicReady(n) && typeof storyGet === 'function' && storySteps(storyGet(n)).length > 0 && qsFor(n).filter(q => q.item).length > 0;
// What is saved, without anything odd (it may come from an old or altered backup) and without what has waited too long.
function seenAll() {
  const o = db.seen && typeof db.seen === 'object' && !Array.isArray(db.seen) ? db.seen : {}, out = [];
  for (const n of Object.keys(o)) { const x = o[n]; if (!x || typeof x !== 'object' || !/^\d{4}-\d\d-\d\d$/.test(x.on) || !seenCan(n)) continue; if (x.on < seenDay(-SEEN_KEEP * (x.w ? 2 : 1))) continue; out.push({ n, on: x.on, w: x.w ? 1 : 0, s: x.s ? 1 : 0, ...(x.w && /^\d{4}-\d\d-\d\d$/.test(x.m) && x.m >= seenDay(0, 4) ? { m: x.m } : {}) }); }
  return out;
}
const seenRow = (x) => ({ on: x.on, ...(x.w ? { w: 1 } : {}), ...(x.s ? { s: 1 } : {}), ...(x.m ? { m: x.m } : {}) });
const seenPut = (n, v) => { const keep = {}; for (const x of seenAll()) keep[x.n] = seenRow(x); if (v) keep[n] = v; else delete keep[n]; db.seen = keep; save(); };
// Today's notes, newest first; until 4 am a night shift's count too. The clock used for that turns over at 4 am, as it does for the morning's question.
const seenOff = () => { const x = db.seenSkip; return x && typeof x === 'object' && x.d === seenDay(0, 4) && Array.isArray(x.l) ? x.l : []; };
// Home is stricter than the tags: "Ruled out asthma in a girl with a cough" and "No PE on the scan" may be tagged, but they are not something to spend tonight on.
// A topic counts only if one mention of it has no ruling-out word before it in that part of the sentence, isn't called normal or unlikely just after, and isn't a relative's.
// "Not sure about asthma" is a reason to read it, so those words are taken out first. A topic the student tagged by hand, never named in the note, counts.
const SEEN_UNSURE = /\b(?:not (?:too |really |very |quite |so )?(?:sure|certain|clear|confident)|no (?:idea|clue)|(?:do|did|does)(?:n['’]?t| not) (?:really |quite )?(?:know|understand|get|remember)|never (?:seen|heard of|met|understood)|not (?:seen|heard of|met))\b/gi;
const SEEN_NO = /\b(?:no|not|nil|denies|denied|denying|without|never|neither|nor|unlikely|(?:rul(?:ed|ing)|rules) out|exclud(?:ed|es|ing)|(?:is|was|were|are|do|does|did|has|have|had)n['’]?t)\b/i, SEEN_NO_AFTER = /^\W*(?:(?:was|were|is|are|has|have|had|been|now|then|got|looks?|seems?|very|both|all)\s+)*(?:normal|nad|negative|clear|unremarkable|unlikely|not|ruled out|excluded)\b/i;
const SEEN_KIN = /\b(?:family history|fhx?|(?:his|her|their|my|whose|patient['’]?s)\s+(?:late\s+)?(?:mum|mother|dad|father|brother|sister|son|daughter|aunt|uncle|cousin|gran(?:dad|dma|ny)?|grand(?:mother|father)|parents?|husband|wife|partner|family)\s+(?:also\s+)?(?:had|has|have|died|with|got))\b/i;
function seenSaid(text, n) {
  const res = topicRe.filter(x => x[1] === n).map(x => x[0]); let named = false;
  for (const s of notHad(text.replace(NOT_TOPIC, ' ').replace(SEEN_UNSURE, ' ')).split(/[\n.!?;,]+|\b(?:but|then|now|although|though)\b/i)) for (const re of res) {
    const x = re.exec(s); if (!x || !topicsIn(s).includes(n)) continue; named = true;
    if (!SEEN_NO.test(s.slice(0, x.index)) && !SEEN_NO_AFTER.test(s.slice(x.index + x[0].length)) && !SEEN_KIN.test(s.slice(0, x.index))) return 1;
  }
  return named ? 0 : -1; // -1: not named at all
}
const seenReal = (c, n) => { const k = seenSaid(caseText(c), n); return k > 0 || k < 0 && Array.isArray(c.tags) && c.tags.includes(n); };
const seenWords = (c, n) => { const own = caseText(c), t = String(c.title || '').trim(), after = own.slice(t.length).trim(), l = (t && own.startsWith(t) && after.startsWith(t.replace(/(…|\.\.\.)$/, '')) ? after : own).split(/[\n.!?;]+/).map(s => s.trim()).filter(Boolean), s = l.find(x => seenSaid(x, n) > 0) || l[0] || ''; return s.length > 46 ? s.slice(0, 44).replace(/\s+\S*$/, '') + '…' : s; };
function seenNotes() {
  if (db.seenAuto === false || SAMPLE) return []; const from = seenDay(0, 4), day = seenDay(), had = seenAll(), out = []; if (had.some(x => x.m && x.m > from)) return []; // tonight's is done
  for (const c of db.cases || []) { if (!c || !(c.on >= from && c.on <= day)) continue; for (const n of caseTopics(c)) if (seenCan(n) && seenReal(c, n) && !had.some(x => x.n === n) && !seenOff().includes(n) && !out.some(x => x.n === n)) out.push({ n, on: day, w: 0, s: 0, t: seenWords(c, n) }); }
  return out;
}
// The topics in the last seven days' notes, for the order of questions and cards (nextup.js). Same care as above: never one only offered, ruled out or a relative's.
// Off with the same switch, and in the last two weeks before an exam, when what is due and what was missed come first.
const SEEN_REAL = new WeakMap();
function seenLately() {
  const out = new Set(); if (db.seenAuto === false || SAMPLE) return out; if (examIso()) { const d = (new Date(db.examDate + 'T12:00') - new Date(seenDay() + 'T12:00')) / 864e5; if (d >= 0 && d <= 14) return out; }
  const from = seenDay(-7, 4), day = seenDay(); for (const c of db.cases || []) {
    if (!c || !(c.on >= from && c.on <= day)) continue; const l = caseTopics(c), key = caseText(c) + '|' + l.join('|'); let was = SEEN_REAL.get(c); if (!was || was.key !== key) SEEN_REAL.set(c, was = { key, l: l.filter(n => seenReal(c, n)) }); was.l.forEach(n => out.add(n));
  }
  return out;
}
const seenMorn = (x) => !!x.m && x.m === seenDay() && new Date().getHours() >= 4;
const seenDue = () => [...seenAll().filter(x => x.on <= seenDay() || seenMorn(x)), ...seenNotes()].sort((a, b) => a.w - b.w || (a.on < b.on ? 1 : a.on > b.on ? -1 : 0)); // tonight's before last week's, newest first
// The step to read: the first after the furthest they have got, or the last one again when it is all read. The questions: the step's own
// first, then ones never answered, then ones got wrong. A week on: one, and one they got wrong if there is one.
function seenStep(n) { const l = storySteps(storyGet(n)).length, at = db.storyAt && typeof db.storyAt === 'object' && Number.isInteger(db.storyAt[n]) ? db.storyAt[n] + 1 : 0, read = db.storyRead && typeof db.storyRead === 'object' && db.storyRead[n]; return read ? 0 : Math.max(0, Math.min(at, l - 1)); }
function seenQs(n, w, k) {
  const l = qsFor(n).filter(q => q.item), on = new Set(w || k === undefined ? [] : stepItems(n, k).qs.map(x => x.id)), rank = (q) => { const z = itemLast(n, q.item.id); return w ? (z ? itemSure(z) ? 2 : 0 : 1) : (on.has(q.item.id) ? 0 : 4) + (!z ? 0 : itemSure(z) ? 2 : 1); };
  return l.map((q, i) => [q, rank(q), i]).sort((a, b) => a[1] - b[1] || a[2] - b[2]).slice(0, w ? 1 : SEEN_ASK).map(x => x[0]);
}
const seenSay = (x) => { const k = seenQs(x.n, x.w).length; return seenMorn(x) ? 'You did this last night. One question' : x.w ? `You ${x.s ? 'did' : 'saw'} this last week. One question` : `${x.t ? '“' + x.t + '”' : x.s ? 'From your results' : 'From placement'}. One step, then ${k} question${k === 1 ? '' : 's'}`; };
// Straight after Save: one row for each thing the log names, two at most. Never a guess made for them. A topic Mess can't ask about yet offers
// what they do have: their own cards on it, or else one line to look up, which Home asks for that evening (lookUps, links.js).
const seenDone = (say, n, a) => `<div class="lsaved seenon"><span>✓ ${say}</span><button class="tlink" data-a="${a}" data-v="${esc(n)}">Take it off</button></div>`, seenAsk = (a, n, say, go) => `<button class="lnext" data-a="${a}" data-v="${esc(n)}">${say}<span aria-hidden="true">${go || '+'}</span></button>`;
function seenOffer(tags) {
  const can = tags.filter(seenCan), c = db.cases.find(x => x.id === (ui.curId || ui.logDone)), on = new Map([...seenAll(), ...seenNotes()].map(x => [x.n, x]));
  const rest = tags.filter(n => TOPICS.has(n) && TOPICS.get(n).kind === 'c' && !can.includes(n)), mine = rest.map(n => [n, cardsFor(n).length]).filter(x => x[1]);
  const out = can.map(n => { const x = on.get(n); return x && !x.w && x.on === seenDay() ? seenDone(`${esc(n)} is on Home for tonight`, n, 'seenoff') : seenAsk('seenadd', n, `5 minutes on ${esc(n)} tonight`); });
  for (const [n, k] of mine) out.push(seenAsk('topiccards', n, `Your ${k === 1 ? 'card' : k + ' cards'} on ${esc(n)}`, '›'));
  const none = rest.find(n => !mine.some(x => x[0] === n)); if (none && c && (c.s_look === none || !lookUps(c).length)) out.push(c.s_look === none ? seenDone(`${esc(none)} is on Home to look up`, none, 'seenlook') : seenAsk('seenlook', none, `Look up ${esc(none)} tonight`));
  return out.slice(0, 2).join('');
}
// Results from elsewhere: the lowest under SCORE_FINE. A line that names a condition offers that one; a line that names only an area offers the
// two in it they have done least on, then worst on. A day's work at most, so never more than two.
{ const base = parseScores; parseScores = function (t) { const r = base(t); if (ui.page === 'Gaps') { const l = String(t).split(/[,;\n]+/).slice(0, 200).map(s => [s, base(s).found]); ui.scoreIn = r.found.map(f => ({ raw: (l.find(([, x]) => x.some(y => y.area === f.area && y.v === f.v)) || [f.raw])[0], area: f.area, v: f.v })); } return r; }; }
function seenScores() {
  const f = (ui.scoreIn || []).filter(x => x.v < SCORE_FINE).sort((a, b) => a.v - b.v)[0]; if (!f || !ui.addOpen) return '';
  const named = topicsIn(f.raw).filter(n => seenCan(n) && areaOf(n) === f.area), went = (n) => { const l = qsFor(n).filter(q => q.item).map(q => itemLast(n, q.item.id)).filter(Boolean); return l.length ? 1 + l.filter(z => z.ok).length / l.length : 0; };
  const l = (named.length ? named : [...TOPICS.keys()].filter(n => TOPICS.get(n).kind === 'c' && areaOf(n) === f.area && seenCan(n)).map((n, i) => [n, went(n), i]).sort((a, b) => a[1] - b[1] || a[2] - b[2]).map(x => x[0])).slice(0, 2); if (!l.length) return '';
  return seenPick(l, `${esc(f.area)}, ${Math.round(f.v)}%.`);
}
// One question from another bank, logged as wrong ("Log one question"): the topics it names, two at most.
{ const base = act.qlog; act.qlog = function (v) { const e = document.getElementById('qlog'), t = e ? e.value.trim() : ''; /* read, not val(): that empties the box */ ui.seenMiss = v === '0' && t ? topicsIn(t).filter(seenCan).slice(0, 2) : null; return base.apply(this, arguments); }; }
for (const k of ['addres', 'addpick']) { const f = act[k]; act[k] = (v) => { ui.scoreIn = ui.seenMiss = null; return f(v); }; } // opening or changing the panel starts afresh
const seenMissed = () => ui.addOpen && Array.isArray(ui.seenMiss) && ui.seenMiss.length ? seenPick(ui.seenMiss, 'Logged.') : '';
function seenPick(l, say) {
  const on = new Map(seenAll().map(x => [x.n, x]));
  return `<div class="seensc" style="margin-top:14px"><p class="s" style="margin:0 0 8px"><b>${say}</b> Five minutes on it tonight?</p><div class="row" style="gap:8px">${l.map(n => { const x = on.get(n), yes = !!x && !x.w && x.on === seenDay(); return `<button class="btn sm" data-a="seenscore" data-v="${esc(n)}" aria-pressed="${yes}">${yes ? '✓ ' : '+ '}${esc(n)}</button>`; }).join('')}</div>${l.some(n => { const x = on.get(n); return x && !x.w && x.on === seenDay(); }) ? '<p class="s m" role="status" style="margin:8px 0 0">On Home for tonight.</p>' : ''}</div>`;
}
// For Home. In the evening the newest leads and up to two more of today's wait in the rows, to choose from; doing one takes the rest away. Last night's
// question leads until the evening. Only a set, paper or station left part-way comes before either. Before the evening, tonight's is last.
const seenEve = () => new Date().getHours() >= 17 || new Date().getHours() < 4;
const seenList = () => { const l = seenDue(), e = seenEve(), m = e ? -1 : l.findIndex(seenMorn); if (m > 0) l.unshift(...l.splice(m, 1)); return l.slice(0, 1).concat(e && l.length && !l[0].w ? l.slice(1).filter(x => !x.w && x.on === seenDay()).slice(0, 2) : []); };
const seenLead = (x) => seenEve() || seenMorn(x);
// "Remind me to look this up tonight" (ready.js) said it would be on Home, and was not (made-up testers, 31 Dec 2026). In the evening, today's
// first thing to look up has a line of its own, in their words, that opens it. A topic already offered for tonight isn't said twice.
const lookEve = () => { if (!seenEve() || SAMPLE) return null; const has = seenList().map(x => x.n), w = lookTodo().find(x => x.on === seenDay() && !has.includes(x.q)); return w ? { ...w, from: (db.cases.find(c => c.id === w.id) || {}).title || '' } : null; };
const lookCarry = (out, k) => { const w = lookEve(); if (w) out.splice(out[k] && out[k].a === 'seengo' ? k + 1 : k, 0, { a: 'lookopen', v: w.id + '\u0001' + w.q, t: w.q, sub: 'You wanted to look this up tonight', frac: -1, ic: 'case' }); return out; };
// out: what Home already has to carry on with, k of them left part-way. The same topic is never there twice.
function seenCarry(out, k) {
  const l = seenList(), row = (x) => ({ a: 'seengo', v: x.n, t: x.n, sub: seenSay(x), frac: -1, ic: 'case' }); if (!l.length) return out;
  const lead = seenLead(l[0]), has = (n) => out.some(y => y.a === 'pickup' && y.t === n), rest = out.slice(k).filter(y => !(lead && y.a === 'pickup' && l.some(x => x.n === y.t)));
  return lead ? [...out.slice(0, k), row(l[0]), ...rest, ...l.slice(1).map(row)] : [...out, ...l.filter(x => x.w || !has(x.n)).map(row)];
}
const seenNow = () => { const l = seenList(), one = (x) => ({ n: x.n, s: seenSay(x), w: x.w, sc: x.s, today: x.on === seenDay(), lead: seenLead(x) }); return l.length ? { ...one(l[0]), more: l.slice(1).map(one) } : null; }; // for "Right now" on a computer
// The step on the page, with the questions waiting at the end of it. Put in after each redraw, so nothing else has to know.
function seenBar() {
  const s = ui.seen, old = document.getElementById('seenbar'); if (!s || ui.page !== 'Topics' || ui.topic !== s.n) { if (s && ui.page !== 'Topics' && !(ui.q && ui.q.seen)) ui.seen = null; if (old) old.remove(); return; }
  const st = document.querySelector('.story #sstep' + s.k); if (!st || old && st.contains(old)) return; if (old) old.remove(); const k = seenQs(s.n, 0, s.k).length;
  const d = document.createElement('div'); d.id = 'seenbar'; d.style.cssText = 'margin:18px 0 6px'; d.innerHTML = `<button class="btn pri" data-a="seenask">Now ${k === 1 ? 'one question' : k + ' questions'} on ${esc(s.n)}</button>`; st.append(d);
}
{ const base = render; render = function () {
  const q = ui.q; if (q && q.seen && ui.page === 'Practice' && (q.stage === 'done' || q.stage === 'session' && q.i >= pool().length - 1 && q.pick !== null)) { const { n, w, m } = q.seen; q.seen = null; ui.seen = null; const x = seenAll().find(y => y.n === n); seenPut(n, m && x ? { on: x.on, w: 1, ...(x.s ? { s: 1 } : {}) } : w ? null : { on: seenDay(SEEN_BACK), w: 1, m: seenDay(1, 4), ...(x && x.s ? { s: 1 } : {}) }); }
  const r = base.apply(this, arguments); try { seenBar(); } catch (e) { } return r;
}; }
const seenStart = (n, w, k, m) => { const l = seenQs(n, w, k); if (!l.length) return; missedStart(l); ui.q.seen = { n, w, m }; };
Object.assign(act, {
  seenadd: (n) => { if (!seenCan(n)) return; const was = seenAll().find(x => x.n === n), undo = ui.logUndo; seenPut(n, { on: seenDay() });
    if (typeof undo === 'function') ui.logUndo = () => { undo(); seenPut(n, was ? seenRow(was) : null); }; // undoing the log undoes this too
    render(); const b = document.querySelector('.seenon button'); if (b) b.focus({ preventScroll: true }); },
  seenscore: (n) => { if (!seenCan(n)) return; const x = seenAll().find(y => y.n === n); if (x && !x.w && x.on === seenDay()) seenPut(n, null); else seenPut(n, { on: seenDay(), s: 1 }); render(); const b = [...document.querySelectorAll('.seensc button')].find(y => y.dataset.v === n); if (b) b.focus({ preventScroll: true }); },
  seenlook: (n) => { const c = db.cases.find(x => x.id === (ui.curId || ui.logDone)); if (!c || !TOPICS.has(n)) return; if (c.s_look === n) delete c.s_look; else if (!lookUps(c).length) c.s_look = n; save(); render(); const b = [...document.querySelectorAll('.ldone [data-a="seenlook"]')].find(y => y.dataset.v === n); if (b) b.focus({ preventScroll: true }); },
  seenoff: (n) => { seenPut(n, null); if (seenNotes().some(x => x.n === n)) { db.seenSkip = { d: seenDay(0, 4), l: [...seenOff(), n] }; save(); } render(); },
  seenauto: () => { if (db.seenAuto === false) delete db.seenAuto; else db.seenAuto = false; save(); render(); const b = document.querySelector('[data-a="seenauto"]'); if (b) b.focus({ preventScroll: true }); },
  seengo: (n) => { const x = seenDue().find(y => y.n === n); if (!x) return render(); if (x.w) return seenStart(n, 1, undefined, seenMorn(x)); const k = seenStep(n); ui.seen = { n, k }; act.topicopen(n); act.storyjump(k); },
  seenask: () => { const s = ui.seen; if (s) seenStart(s.n, 0, s.k); }
});
