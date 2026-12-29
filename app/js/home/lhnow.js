// Mess · home/lhnow.js · "Right now" on the laptop Home: the one thing to do next, why, and what else it could be.
// Plain rules and the student's own data, on this device, no AI. No page code in here, so tests/lh-now.test.js can run it alone.
// lhNow(f) takes facts (below) and gives a list, best first. Every item says why it is there, in words that are true of the facts it was given.
//   now      minutes since midnight           events  today's, [{ s, e, t }]          smart / learn  the two switches (on unless false)
//   story    { n, step, of } part-read         cards   how many are due                 only    kinds the student wants suggested (all if missing)
//   weak     { n, pct }                        missed  questions got wrong, not redone  skip    ids put aside today, oldest first
//   tasks    [{ i, t, due: days from today }]  go      text => where it leads (lhGo)    learned what lhLearn has counted
//   back     how many of those were missed before today, ten at most          first   { n, steps } the story to start a new student on
//   look     { t, from, id } to look up        logged  has anything been logged today   live    { a, v, t, sub } a set, paper or station left part-way
const LH_KINDS = ['Story', 'Cards', 'Questions', 'Try again', 'Station', 'Placement', 'To-dos', 'Read'], LH_BANDS = ['morning', 'afternoon', 'evening'];
const lhBand = (m) => m < 720 ? 'morning' : m < 1020 ? 'afternoon' : 'evening', LH_CLIN = /\b(?:ward|clinic|theatre|placement|bedside|on[- ]call|take|clerking|night shift|gp surgery)\b/i;
const lhAt = (n) => String(Math.floor(n / 60)).padStart(2, '0') + ':' + String(n % 60).padStart(2, '0'), lhDur = (n) => n < 60 ? n + ' min' : Math.floor(n / 60) + ' h' + (n % 60 ? ' ' + n % 60 + ' min' : ''), lhLow = (t) => /^[A-Z][a-z]/.test(t) ? t.charAt(0).toLowerCase() + t.slice(1) : t;
// The free time from now: until the next event, or to the end of the day (until: 0). Null while something is on.
function lhGap(events, now) { if (events.some(e => e.s <= now && now < e.e)) return null; const nx = events.filter(e => e.s > now).sort((a, b) => a.s - b.s)[0]; return nx ? { m: nx.s - now, until: nx.s } : { m: 1440 - now, until: 0 }; }
function lhNow(f) {
  const now = f.now, all = (f.events || []).slice().sort((a, b) => a.s - b.s), cur = all.find(e => e.s <= now && now < e.e), nx = all.find(e => e.s > now), gap = lhGap(all, now), late = now >= 1200, sm = f.smart !== false, out = [];
  const add = (id, kind, n, x) => { if (!f.only || f.only.includes(kind)) out.push({ id, kind, n, ...x }); }, few = (n, one, many) => `${n} ${n === 1 ? one : many || one + 's'}`;
  const free = gap && gap.until ? `You’re free until ${lhAt(gap.until)}` : gap ? 'Nothing else on today' : '', plan = 'You planned this for now', on = !cur || !sm ? '' : /\b(?:flash)?cards?\b/i.test(cur.t) ? 'Cards' : /\bosce/i.test(cur.t) ? 'Station' : /\b(?:questions?|revis)/i.test(cur.t) ? 'Questions' : LH_CLIN.test(cur.t) ? 'Placement' : 'busy';
  if (f.live) add('live', 'Questions', 118, { t: 'Finish ' + lhLow(f.live.t), s: f.live.sub || '', y: 'You left this part-way', ic: 'play', a: f.live.a, v: f.live.v, mins: 10 });
  if (f.story) { const left = f.story.of ? Math.max(1, f.story.of - f.story.step + 1) : 0; add('story', 'Story', !sm ? 100 : gap && gap.m >= 25 && !late ? 80 : 40, { t: (f.story.step > 1 ? 'Finish ' : 'Read ') + f.story.n, s: f.story.of ? `Step ${f.story.step} of ${f.story.of}` : 'Where you left off', y: [gap && gap.m >= 25 && !late && sm ? free : '', left ? few(left, 'step') + ' left' : ''].filter(Boolean).join('. ') || 'You started this', ic: 'book', a: 'pickup', v: '', mins: 20 }); }
  const set = f.cards > 25 ? f.cardSet || 20 : f.cards; // the handful Flashcards opens with (steps.js)
  if (f.cards) add('cards', 'Cards', !sm ? 90 : on === 'Cards' ? 120 : late ? 88 : gap && gap.m < 25 ? 84 : 62, { t: `Go over ${few(set, 'card')}`, s: set < f.cards ? `${f.cards} due in all` : 'Due today', y: on === 'Cards' ? plan : late && sm ? 'A quick one to end the day' : gap && gap.m < 25 && sm ? `${free}, and cards fit a short gap` : 'They came up for review today', ic: 'cards', a: 'goto', v: 'Practice/Flashcards', mins: Math.max(3, Math.min(30, Math.round(set / 2))) });
  if (on === 'Questions') add('plan', 'Questions', 120, { t: cur.t, s: 'Until ' + lhAt(cur.e), y: plan, ic: 'help', a: 'goto', v: 'Practice/Questions', mins: cur.e - now });
  if (f.weak) add('weak', 'Questions', !sm ? 80 : late ? 50 : 66, { t: 'Practise ' + f.weak.n, s: f.weak.pct + '% so far', y: 'Your lowest', ic: 'help', a: 'qgo2', v: f.weak.n, mins: 12 });
  if (f.back) add('wrong', 'Try again', !sm ? 70 : 82, { t: 'Try the ones you missed', s: few(f.back, 'question'), y: 'You got ' + (f.back === 1 ? 'it' : 'them') + ' wrong last time', ic: 'undo', a: 'missedback', v: '', mins: Math.min(20, 2 + f.back) }); // from the next day, ahead of a part-read story
  else if (f.missed) add('wrong', 'Try again', !sm ? 70 : 55, { t: 'Try the ones you missed', s: few(f.missed, 'question'), y: 'You haven’t gone back to ' + (f.missed === 1 ? 'it' : 'them') + ' yet', ic: 'undo', a: 'lhmissed', v: '', mins: Math.min(20, 2 + f.missed) });
  { const os = all.find(e => /\bosce/i.test(e.t) && e.e > now); if (os) add('osce', 'Station', !sm ? 60 : on === 'Station' ? 120 : os.s - now <= 75 ? 90 : 35, { t: 'Pick a station', s: os.t, y: os.s <= now ? plan : `Yours is at ${lhAt(os.s)}`, ic: 'osce', a: 'goto', v: 'Practice/OSCE', mins: 10 }); }
  if (sm) {
    const log = { ic: 'case', a: 'goto', v: 'Placement', mins: 2 }, past = all.filter(e => e.e <= now && now - e.e <= 120 && LH_CLIN.test(e.t)).pop(), look = (y) => f.look && add('look', 'Placement', 95, { t: f.look.t, s: 'You wanted to look this up, from ' + f.look.from, y, ic: 'case', a: 'lookopen', v: f.look.id, mins: 5 });
    if (on === 'Placement') { look('For a quiet minute, or ask someone there'); if (!f.logged && !f.logs) add('log', 'Placement', 110, { t: 'What have you seen so far?', s: `${cur.t}, until ${lhAt(cur.e)}`, y: 'One line now is easier than remembering later', form: true, ...log }); }
    else if (past && !f.logged && !f.logs) add('log', 'Placement', 72, { t: 'Log your ' + lhLow(past.t), s: 'It finished at ' + lhAt(past.e), y: 'One line while you remember it', ...log });
    if (!cur && nx && LH_CLIN.test(nx.t) && nx.s - now <= 90) look(`${nx.t} is at ${lhAt(nx.s)}, so someone may ask`);
    const tk = f.tasks || [], here = tk.filter(t => !(t.due > 0)); if (late && here.length) add('move', 'To-dos', 86, { t: few(here.length, 'to-do') + ' left', s: 'Move to tomorrow', y: 'It’s late. They’ll keep until morning', ic: 'tick', a: 'lhmove', v: '', mins: 1 });
    if (!cur) for (const t of tk) { // what they wrote themselves, when it leads somewhere
      const r = f.go && f.go(t.t); if (!r) continue; const fits = gap && gap.m >= r.mins, soon = t.due < 0 ? 'Overdue. ' : t.due === 0 ? 'Due today. ' : t.due === 1 ? 'Due tomorrow. ' : '';
      add('task' + t.i, 'To-dos', (late ? 52 : fits ? 84 : 58) + (soon ? 12 : 0), { t: t.t, s: r.says, y: `${soon}On your list. About ${lhDur(r.mins)}${fits && gap.until ? `, and you’re free until ${lhAt(gap.until)}` : ''}`, ic: r.ic, a: r.a, v: r.v, mins: r.mins, task: t.i });
    }
    if (nx && !cur && nx.s - now <= 180) { const r = f.go && f.go(nx.t); if (r && (r.kind === 'Read' || r.kind === 'Story')) add('prep', 'Read', gap.m >= 15 ? 74 : 40, { t: 'Get ready for ' + lhLow(nx.t), s: r.says, y: `It’s at ${lhAt(nx.s)}, in ${lhDur(nx.s - now)}`, ic: r.ic, a: r.a, v: r.v, mins: Math.min(r.mins, gap.m) }); }
    if (f.learn !== false && f.learned) { const L = lhLearned(f.learned), b = lhBand(now); for (const x of out) { const k = L[x.kind + ':' + b]; if (!k || x.n >= 100) continue; /* what was planned, or left part-way, is never moved */ x.n += Math.min(18, k.go * 6) - Math.min(36, k.no * 12); if (k.go >= 2 && k.go > k.no) x.y += `. You often do this in the ${b}`; } }
  }
  const sk = f.skip || []; out.sort((a, b) => sk.indexOf(a.id) - sk.indexOf(b.id) || b.n - a.n); // put aside: after everything else, the one skipped first comes back first
  if (!out.length && f.fresh && f.first) return [{ id: 'none', kind: '', n: 0, t: f.first.n, s: 'Your first story', y: `${f.first.steps} short steps, then questions on it`, ic: 'book', a: 'topicopen', v: f.first.n, mins: 20 }, { id: 'pick', kind: '', n: 0, t: 'Or pick your own', s: 'Every topic', y: '', ic: 'find', a: 'go', v: 'Topics', mins: 20 }];
  return out.length ? out : [{ id: 'none', kind: '', n: 0, t: f.fresh ? 'Your first topic' : 'Nothing needs you right now', s: f.fresh ? 'A story to read, then cards and questions on it' : 'Pick any topic, or stop here', y: '', ic: 'book', a: 'go', v: 'Topics', mins: 20 }];
}
// What it learns: how often each kind was started or skipped, by time of day. Only counts, on this device. A saved copy can hold anything, so only
// what makes sense is read.
function lhLearned(s) { const o = {}; if (!s || typeof s !== 'object') return o; for (const k of LH_KINDS) for (const b of LH_BANDS) { const id = k + ':' + b, x = Object.prototype.hasOwnProperty.call(s, id) && s[id]; if (x && Number.isInteger(x.go) && Number.isInteger(x.no) && x.go >= 0 && x.no >= 0) o[id] = { go: Math.min(x.go, 50), no: Math.min(x.no, 50) }; } return o; }
function lhLearn(s, kind, what, now) { const o = lhLearned(s); if (!LH_KINDS.includes(kind) || (what !== 'go' && what !== 'no')) return o; const id = kind + ':' + lhBand(now); o[id] = o[id] || { go: 0, no: 0 }; o[id][what] = Math.min(50, o[id][what] + 1); return o; }
if (typeof module !== 'undefined') module.exports = { lhNow, lhGap, lhLearned, lhLearn, LH_KINDS };
