// Mess · home/lhopts.js · What each box on the laptop Home can be set to, and how it is kept (db.lh).
// Every panel has the same three parts in the same order: Size, Colour, What it shows. A setting is only here if the app has real data for it.
// db.lh = { lay, mine, saved: [{ n, l }], opts, top, fill, auto, back, learn, skip, note, old }. A backup can hold anything, so everything is read
// strictly here and nothing else reads db.lh: a value that is not one of the choices is the first value again.
const LH_TONES = [['plain', 'Plain'], ['white', 'White'], ['gold', 'Gold'], ['tint', 'Tinted']], LH_WHITE = ['next', 'carry', 'cards'];
// [type, id, label, choices or first value, first value]. on: yes or no. one: pick one. many: pick any, at least one.
const LH_DEF = {
  next: [['on', 'smart', 'Change with the time of day', true], ['on', 'learn', 'Learn from what I skip and start', true], ['many', 'show', 'What it can suggest', ['Story', 'Cards', 'Questions', 'Try again', 'Station', 'Placement', 'To-dos', 'Read'], ['Story', 'Cards', 'Questions', 'Try again', 'Station', 'Placement', 'To-dos', 'Read']], ['on', 'others', 'Other ideas under it', true], ['on', 'slot', 'How long you’re free', true]],
  carry: [['on', 'also', 'Others you’ve started', true]],
  day: [['one', 'view', 'Today as', ['Timescale', 'List'], 'Timescale'], ['on', 'week', 'The week along the top', true], ['on', 'tasks', 'To-dos', true], ['on', 'goes', 'Where each thing leads', true], ['on', 'free', 'Free time', true], ['on', 'past', 'What’s finished', true], ['on', 'type', 'A line to type into', true]],
  stats: [['many', 'show', 'What it tells you', ['Weak spot', 'Still to try', 'Tomorrow'], ['Weak spot', 'Still to try', 'Tomorrow']], ['on', 'cmp', 'Compare with last week', true]],
  todo: [['one', 'sort', 'Order', ['As added', 'Due first'], 'As added'], ['on', 'ticked', 'Ticked ones', true], ['on', 'goes', 'Where each one leads', true], ['on', 'ideas', 'Things worth adding', true], ['on', 'type', 'A line to type into', true]],
  cards: [['on', 'here', 'Do the cards here', true], ['many', 'grades', 'Buttons', ['Again', 'Hard', 'Good', 'Easy'], ['Again', 'Hard', 'Good', 'Easy']]],
  weak: [['on', 'here', 'Answer here', true], ['one', 'from', 'Questions from', ['Your lowest', 'A mix'], 'Your lowest'], ['on', 'score', 'Your score', true]],
  wrong: [['on', 'here', 'Answer here', true]],
  exam: [['one', 'unit', 'Count in', ['Days', 'Weeks'], 'Days']],
  case: [['on', 'chips', 'Saw, Did, Learned', true], ['on', 'look', 'What to look up', true]],
  station: [['one', 'who', 'Practise', ['Both', 'With a friend', 'On my own'], 'Both']],
  week: [['one', 'from', 'Start from', ['Today', 'Tomorrow'], 'Tomorrow'], ['on', 'wkend', 'The weekend', true]],
  rem: [['on', 'test', 'Make me say it first', true]],
  desk: [['one', 'len', 'Focus for', ['15 minutes', '25 minutes', '45 minutes', '60 minutes', 'Until I stop'], '25 minutes'], ['on', 'what', 'How long you’re free', true]],
  short: [['on', 'add', 'Add a site', true]],
  games: [['one', 'which', 'Games', ['Starred', 'All'], 'Starred'], ['on', 'got', 'Where you got to', true]],
  note: [['on', 'big', 'Bigger writing', false]],
  sum: [['one', 'kind', 'Kind of sum', ['Any', 'Doses', 'Strengths', 'Rates'], 'Any']],
  paper: [['one', 'n', 'How many questions', ['10', '20', '40'], '10'], ['one', 'clock', 'Clock', ['Exam pace', '25% extra time', 'No clock'], 'Exam pace']],
  areas: [['one', 'order', 'Order', ['Lowest first', 'Highest first'], 'Lowest first'], ['on', 'num', 'The numbers', true]],
  signs: [['one', 'order', 'Order', ['Newest first', 'Oldest first'], 'Newest first']],
  streak: [['on', 'mins', 'Questions this week', true]],
  calc: [['on', 'find', 'A line to search', true]], mail: []
};
// The sizes offered in the panel: the most useful few of the box's own (LH_BOX in lhgrid.js). Dragging reaches the rest.
const LH_SIZES = { next: '2x1 4x1 2x2 4x2 4x3 2x3', carry: '2x1 4x1 2x2 4x2 2x3 4x3', day: '2x1 6x1 4x2 2x3 2x5 4x3', stats: '2x1 4x1 2x2 2x3 4x2', todo: '2x1 4x1 2x2 4x2 2x4', cards: '1x1 2x1 4x1 2x2 2x3', weak: '2x1 2x2 4x2 2x3', wrong: '2x1 2x2 4x2 2x3', exam: '1x1 2x1 2x2', case: '2x1 4x1 2x2 2x3', station: '2x1 2x2', week: '4x1 2x2 4x2 6x2', rem: '2x1 3x1', desk: '1x1 2x1 2x2 3x3', short: '2x1 4x1 2x2', games: '2x2 3x2 4x2', note: '2x1 2x2 4x2 2x3', sum: '2x1 4x1 2x2 4x2', paper: '2x1 2x2', areas: '2x1 2x2 2x3 4x2', signs: '2x1 4x1 2x2', streak: '2x1 3x1', calc: '2x1 2x2 4x2 2x3', mail: '2x1 3x1' };
const lhObj = (o) => o && typeof o === 'object' && !Array.isArray(o) ? o : {}, lhOwn = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
const lhDb = () => lhObj(db.lh), lhSet = (o) => { db.lh = Object.assign({}, lhDb(), o); save(); };
function lhOpt(k, id) {
  const o = lhObj(lhObj(lhDb().opts)[k]), x = lhOwn(o, id) ? o[id] : undefined; if (id === 'tone') return LH_TONES.some(t => t[0] === x) ? x : LH_WHITE.includes(k) ? 'white' : 'plain';
  const d = LH_DEF[k].find(d => d[1] === id), first = d[0] === 'on' ? d[3] : d[4];
  if (d[0] === 'on') return typeof x === 'boolean' ? x : first; if (d[0] === 'one') return d[3].includes(x) ? x : first;
  const l = Array.isArray(x) ? d[3].filter(v => x.includes(v)) : []; return l.length ? l : first;
}
const lhOptSet = (k, id, v) => { const all = lhObj(lhDb().opts); lhSet({ opts: { ...all, [k]: { ...lhObj(all[k]), [id]: v } } }); };
const lhOptOwn = (k) => ['tone', ...LH_DEF[k].map(d => d[1])].some(id => lhOwn(lhObj(lhObj(lhDb().opts)[k]), id));
// The top of the page: what is switched off ('hi', 'days', 'pet').
const lhTop = (id) => !(Array.isArray(lhDb().top) && lhDb().top.includes(id));
// Up to three layouts the student named.
const lhSaved = () => (Array.isArray(lhDb().saved) ? lhDb().saved : []).filter(x => x && typeof x.n === 'string' && x.n.trim() && lhRead(x.l)).slice(0, 3).map(x => ({ n: x.n.slice(0, 18), l: x.l }));
// Ideas put aside today, oldest first. A new day starts with none.
const lhSkips = () => { const s = lhObj(lhDb().skip); return s.d === todayKey() && Array.isArray(s.ids) ? s.ids.filter(x => typeof x === 'string').slice(-20) : []; };
const lhNote = (v) => { if (v === undefined) return typeof lhDb().note === 'string' ? lhDb().note : ''; lhSet({ note: String(v).slice(0, 4000) }); };
