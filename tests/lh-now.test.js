// "Right now" on the laptop Home (app/js/home/lhnow.js), without a browser: the right thing at the right time, a reason that is true, what the
// student planned first, skips and learning that move things but never hide them, and nothing made up for a new student.
const { lhNow, lhLearn, lhLearned, LH_KINDS } = require('../app/js/home/lhnow.js'), { lhGo } = require('../app/js/home/lhline.js'), errs = [], T = (h, m = 0) => h * 60 + m;
const go = (t) => lhGo(t, { topics: (x) => /asthma/i.test(x) ? ['Asthma'] : [] }), F = { story: { n: 'Asthma', step: 4, of: 6 }, cards: 12, weak: { n: 'Neurosciences', pct: 38 }, missed: 3, tasks: [], go, events: [] };
const is = (why, f, id, y) => { const a = lhNow({ ...F, ...f })[0]; if (a.id !== id) errs.push(`${why}: it picked ${a.id} (${a.t}), not ${id}`); else if (y && !y.test(a.y)) errs.push(`${why}: the reason is "${a.y}"`); };
is('a free morning', { now: T(9) }, 'story', /Nothing else on today\. 3 steps left/);
is('a free hour', { now: T(9), events: [{ s: T(11), e: T(12), t: 'Teaching' }] }, 'story', /free until 11:00/);
is('ten minutes', { now: T(10, 50), events: [{ s: T(11), e: T(12), t: 'Teaching' }] }, 'cards', /short gap/);
is('planned cards', { now: T(9), events: [{ s: T(9), e: T(10), t: 'Flashcards' }] }, 'cards', /planned/);
is('planned questions', { now: T(9), events: [{ s: T(9), e: T(10), t: 'Neuro questions' }] }, 'plan', /planned/);
is('on the ward', { now: T(10), events: [{ s: T(9), e: T(12), t: 'Ward round' }] }, 'log'); is('on the ward, logged', { now: T(10), logged: true, look: { t: 'Why hold it?', from: '78M', id: 'c1' }, events: [{ s: T(9), e: T(12), t: 'Ward round' }] }, 'look');
is('before clinic', { now: T(8), look: { t: 'Why hold it?', from: '78M', id: 'c1' }, events: [{ s: T(9), e: T(12), t: 'Clinic' }] }, 'look', /Clinic is at 09:00/);
is('OSCE practice soon', { now: T(13), events: [{ s: T(14), e: T(15), t: 'OSCE with Priya' }] }, 'osce', /14:00/);
is('late', { now: T(21) }, 'cards'); is('late, no cards, to-dos left', { now: T(21), cards: 0, tasks: [{ i: 0, t: 'laundry' }] }, 'move');
is('a to-do due today', { now: T(9), tasks: [{ i: 2, t: 'asthma', due: 0 }] }, 'task2', /^Due today\. On your list/); is('left part-way', { now: T(9), live: { a: 'sessgo', v: 'Questions', t: 'Questions', sub: '4 of 10' } }, 'live');
is('missed yesterday', { now: T(9), back: 3 }, 'wrong', /wrong last time/); is('missed yesterday, but a to-do is due', { now: T(9), back: 3, tasks: [{ i: 0, t: 'Read asthma', due: 0 }] }, 'task0'); is('put aside', { now: T(9), skip: ['story'] }, 'weak'); is('new student', { now: T(9), story: null, cards: 0, weak: null, missed: 0, fresh: true }, 'none');
is('not smart: always the same', { now: T(23), smart: false, events: [{ s: T(22), e: T(23, 30), t: 'Flashcards' }] }, 'story'); is('only cards wanted', { now: T(9), only: ['Cards'] }, 'cards');
{ let L = {}; for (let i = 0; i < 3; i++) L = lhLearn(L, 'Story', 'no', T(9)); is('skipped three mornings', { now: T(9), learned: L }, 'weak'); is('and the afternoon is untouched', { now: T(14), learned: L }, 'story'); is('learning switched off', { now: T(9), learned: L, learn: false }, 'story');
  if (!lhNow({ ...F, now: T(9), learned: L }).some(x => x.id === 'story')) errs.push('a skipped kind is gone, not just lower'); let C = {}; for (let i = 0; i < 50; i++) C = lhLearn(C, 'Cards', 'no', T(9)); is('planned beats learned', { now: T(9), learned: C, events: [{ s: T(9), e: T(10), t: 'Flashcards' }] }, 'cards'); }
for (const s of [null, 5, 'x', [], { 'Story:morning': 5 }, { 'Story:morning': { go: -1, no: 2 } }, { 'Story:morning': { go: 1.5, no: 0 } }, JSON.parse('{"__proto__":{"go":1,"no":1}}'), { 'Nope:morning': { go: 1, no: 1 } }]) if (Object.keys(lhLearned(s)).length) errs.push('damaged counts were taken: ' + JSON.stringify(s));
if (lhLearned({ 'Cards:evening': { go: 9e9, no: 0 } })['Cards:evening'].go !== 50) errs.push('a count is not capped');
// every quarter of an hour, on a full and an empty day: a reason and an action every time, no gap where a value should be, no kind that has no switch
const day = [{ s: T(8), e: T(9), t: 'Ward round' }, { s: T(10), e: T(12), t: 'Clinic' }, { s: T(13), e: T(14), t: 'Asthma teaching' }, { s: T(15), e: T(16), t: 'OSCE with Priya' }, { s: T(17), e: T(18), t: 'Gym' }];
for (const events of [day, [], [{ s: 0, e: 1440, t: 'Away' }]]) for (let now = 0; now < 1440; now += 15) for (const x of lhNow({ ...F, now, events, look: { t: 'Q', from: 'C', id: 'c' }, tasks: [{ i: 0, t: '20 asthma questions', due: 1 }, { i: 1, t: 'laundry' }] })) { const s = [x.t, x.s, x.y, x.a].join(' '); if (/undefined|NaN|null|\bfalse\b/.test(s) || !x.t || !x.a || !x.y || !(x.mins > 0) || !LH_KINDS.includes(x.kind)) errs.push(`at ${now}, ${x.id} says: ${s}`); }
if (errs.length) { console.error('lh-now FAILED:\n- ' + errs.slice(0, 20).join('\n- ')); process.exit(1); }
console.log('lh-now passed');
