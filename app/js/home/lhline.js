// Mess · home/lhline.js · Reads a line typed on the laptop Home: when it is, how long it takes, and where in Mess it leads.
// Rules only, on this device, no AI. No page code in here, so tests/lh-line.test.js can run it alone.
// lhLine(text, { now, off, topics, cases }) gives { kind: 'event' | 'task', label, start, end, date, due, dueAt, back, mins, go, bits }.
//   now     a Date; off: kinds of bit the student tapped away ('time', 'day', 'due', 'len'), whose words then stay in the label
//   topics  text => names of topics in it (topicsIn in the app); cases: their own cases
//   bits    what was understood, for the hint under the line: { k, words, says }
// A time makes it an event. A day moves it there. "by Friday" is a deadline. "from Tuesday" is only where something came from.
const LH_DAYS = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'], LH_MON = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
const LH_D = '(?:mon(?:day)?|tue(?:s(?:day)?)?|wed(?:s|nesday)?|thu(?:r(?:s(?:day)?)?)?|fri(?:day)?|sat(?:urday)?|sun(?:day)?)', LH_M = '(?:jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sept?(?:ember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)';
const LH_DATE = `(?:the\\s+)?\\d{1,2}(?:st|nd|rd|th)?\\s+(?:of\\s+)?${LH_M}|${LH_M}\\s+\\d{1,2}(?:st|nd|rd|th)?`, LH_UNIT = '(?!\\s*(?:%|mg|mcg|g|kg|ml|l|mmol|mmhg|bpm|units?|questions?|qs|mcqs?|sbas?|cards?|cases?|patients?|pages?|weeks?|days?|months?|years?|times?)\\b|\\s*%)';
const lhKey = (d) => d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0');
const lhPlus = (now, n) => { const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + n); return lhKey(d); };
const lhClock = (n) => Math.floor(n / 60) + ':' + String(n % 60).padStart(2, '0');
const lhCap = (t) => t.charAt(0).toUpperCase() + t.slice(1);
// A day in words, as yyyymmdd. A weekday is the next one to come (today counts, unless it says "next"); a date that has gone by is next year's.
function lhDay(w, now, next) {
  w = w.toLowerCase().replace(/^(?:on|this|next|the)\s+/, '').trim();
  if (/^to(?:day|night)$/.test(w)) return lhPlus(now, 0); if (/^(?:tomorrow|tmrw|tmr)$/.test(w)) return lhPlus(now, 1);
  const m = LH_MON.findIndex(x => w.replace(/[^a-z ]/g, '').split(' ').some(p => p.startsWith(x))), n = +(/\d{1,2}/.exec(w) || [])[0];
  if (n && m >= 0) { let y = now.getFullYear(), d = new Date(y, m, n); if (d.getMonth() !== m) return ''; if (lhKey(d) < lhKey(now)) d = new Date(++y, m, n); return d.getMonth() === m ? lhKey(d) : ''; }
  const k = LH_DAYS.findIndex(x => x.startsWith(w.slice(0, 3))); if (k < 0) return ''; const gap = (k - now.getDay() + 7) % 7; return lhPlus(now, gap || (next ? 7 : 0));
}
const lhDaySays = (key, now) => { if (key === lhPlus(now, 0)) return 'today'; if (key === lhPlus(now, 1)) return 'tomorrow'; const d = new Date(+key.slice(0, 4), +key.slice(4, 6) - 1, +key.slice(6)), far = (d - now) / 864e5 > 6; return far ? d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }) : lhCap(LH_DAYS[d.getDay()]); };
function lhLine(raw, o = {}) {
  const now = o.now || new Date(), off = o.off || [], use = (k) => !off.includes(k), bits = []; let t = String(raw || '').slice(0, 300).replace(/\s+/g, ' ').trim(), start, end, date = lhPlus(now, 0), due = '', dueAt, back = '', len = 0, dated = false;
  const cut = (k, words, says) => { t = t.replace(words, ' ').replace(/\s+/g, ' ').trim(); bits.push({ k, words: words.trim(), says }); };
  const clock = (h, m, ap) => { h = +h; ap = (ap || '').toLowerCase(); if (h > 23 || +(m || 0) > 59 || (ap && (h > 12 || !h))) return NaN; if (ap === 'pm' && h < 12) h += 12; if (ap === 'am' && h === 12) h = 0; if (!ap && m === undefined && h && h < 7) h += 12; return h * 60 + +(m || 0); }; // "at 3" is the afternoon, as parseDay has it
  const was = new RegExp(`\\b(?:from|last|since)\\s+(?:last\\s+)?(${LH_D}|yesterday)\\b(?!\\s*(?:to|until|till|-))`, 'i').exec(t); if (was) back = was[1];
  const by = new RegExp(`\\b(?:by|before|due(?:\\s+(?:on|by))?)\\s+((?:next\\s+)?(?:tomorrow|today|tonight|${LH_DATE}|${LH_D}))\\b(?!\\s+(?:round|clinic|teaching|theatre))`, 'i').exec(t), byT = !by && /\b(?:by|before|due(?: at)?)\s+(\d{1,2})(?:[:.](\d\d))?\s*(am|pm)?\b/i.exec(t);
  if (by && use('due')) { const d = lhDay(by[1], now, /^next/i.test(by[1])); if (d) { due = d; cut('due', by[0], 'by ' + lhDaySays(d, now)); } }
  else if (byT && (byT[2] || byT[3]) && use('due')) { const c = clock(byT[1], byT[2], byT[3]); if (c >= 0) { due = lhPlus(now, 0); dueAt = c; cut('due', byT[0], 'by ' + lhClock(c)); } }
  if (!due && use('day')) {
    const m = new RegExp(`\\b(?:on\\s+)?(?:${LH_DATE})\\b`, 'i').exec(t) || /\b(?:tomorrow|tmrw|tmr|today|tonight)\b/i.exec(t) || new RegExp(`\\b(?:on|this|next)\\s+${LH_D}\\b`, 'i').exec(t) || (!was && /\b(?:mon|tues?|weds?|thurs?|fri)\b|\b(?:mon|tues|wednes|thurs|fri|satur|sun)day\b/i.exec(t)); // "sat" and "sun" alone are too often words
    const d = m && !/\b(?:may|march)\s+\d/.test(m[0]) && lhDay(m[0], now, /^next/i.test(m[0])); if (d) { date = d; dated = true; cut('day', m[0], lhDaySays(d, now)); }
  }
  const span = /\bfor\s+(?:about\s+)?(\d+(?:\.\d+)?|half an|an?)\s*(hours?|hrs?|h|minutes?|mins?|m)(?:\s*(?:and\s*)?(\d+)\s*(?:minutes?|mins?|m))?\b/i.exec(t);
  if (span && use('len')) { const n = /^half/i.test(span[1]) ? .5 : /^a/i.test(span[1]) ? 1 : +span[1]; len = Math.round(n * (/^m/i.test(span[2]) ? 1 : 60)) + +(span[3] || 0); if (len > 0 && len <= 960) cut('len', span[0], lhLast(len)); else len = 0; }
  if (use('time') && !due) {
    const r = new RegExp(`(^|\\b(?:from|at)\\s+|\\b)(\\d{1,2})(?:[:.]([0-5]\\d))?\\s*(am|pm)?\\s*(?:-|–|to|until|till)\\s*(\\d{1,2})(?:[:.]([0-5]\\d))?\\s*(am|pm)?\\b${LH_UNIT}`, 'i').exec(t);
    if (r && (r[3] || r[4] || r[6] || r[7] || /from|at/i.test(r[1]) || r.index === 0)) {
      let a1 = r[4]; if (!a1 && r[7] && +r[2] <= +r[5] && +r[5] !== 12) a1 = r[7]; let a = clock(r[2], r[3], a1), z = clock(r[5], r[6], r[7]); if (z <= a && !r[7]) z += 720; // "9-5", "11 to 1"
      if (a >= 0 && z > a && z <= 1440) { start = a; end = Math.min(z, 1439); cut('time', r[0], `${lhClock(start)} to ${lhClock(end)}`); }
    }
    if (start === undefined) {
      const m = /\b(?:at\s+|from\s+)?(\d{1,2})[:.]([0-5]\d)\s*(am|pm)?\b(?!\s*(?:%|mg|mcg|g|kg|ml|l|mmol|cm)\b)/i.exec(t) || /\b(?:at\s+|from\s+)?(\d{1,2})()\s*(am|pm)\b/i.exec(t) || new RegExp(`\\bat\\s+(\\d{1,2})()()\\b${LH_UNIT}`, 'i').exec(t), c = m ? clock(m[1], m[2] || undefined, m[3]) : NaN;
      if (c >= 0) { start = c; end = Math.min(1439, c + (len || 60)); cut('time', m[0], lhClock(c)); }
    }
  }
  const label = lhCap(t.replace(/^(?:at|on|from|,|-)\s+|\s+(?:at|on|from|by|,|-)$|\s*,\s*$/gi, '').trim()), ev = start !== undefined, go = lhGo(label, o);
  return { kind: ev ? 'event' : 'task', label: label || (ev ? 'Busy' : ''), start, end, date, dated, due, dueAt, back, mins: ev ? end - start : len || (go ? go.mins : 20), go, bits };
}
const lhLast = (n) => n < 60 ? n + ' min' : Math.floor(n / 60) + (n < 120 ? ' hour' : ' hours') + (n % 60 ? ' ' + n % 60 + ' min' : '');
// Where a line leads: one next step or none. { a, v } is an action of the app's own, `ic` its symbol, `says` its name, `mins` a guess.
function lhGo(text, o = {}) {
  const l = String(text || '').toLowerCase(), tp = ((o.topics ? o.topics(text) : []) || [])[0] || '', n = Math.min(200, +(/\b(\d{1,3})\s+(?:\w+\s+){0,2}(?:questions?|qs|cards?|flashcards?|mcqs?|sbas?)\b/.exec(l) || [])[1] || 0), to = (a, v, ic, says, mins, kind) => ({ a, v, ic, says, mins, kind, topic: tp });
  if (/^(?:e-?mail|message|reply|ring|call|text|phone|book|chase|ask|pay|buy)\b/.test(l)) return /^(?:e-?mail|reply)\b/.test(l) ? to('goto', 'Links', 'mail', 'Open your links, where your email is', 5, 'To-dos') : null; // a job outside Mess
  if (/\b(?:mock|timed|past paper)\b/.test(l)) return to('goto', 'Practice/Exam', 'hour', 'Open the timed paper', 30, 'Questions');
  if (/\b(?:flash ?)?cards?\b|\banki\b/.test(l)) return to('goto', 'Practice/Flashcards', 'cards', 'Go over your cards', n ? Math.max(5, Math.round(n / 2)) : 6, 'Cards');
  if (/\bosces?\b|\bstations?\b|history[- ]taking/.test(l)) return to('goto', 'Practice/OSCE', 'osce', 'Pick a station', 10, 'Station');
  if (/\b(?:questions?|qs|mcqs?|sbas?|quiz)\b/.test(l) || /^(?:practi[sc]e|revise)\b/.test(l)) return tp && (!o.asks || o.asks(tp)) ? to('fixqs', tp, 'help', `Start ${tp} questions`, Math.max(5, Math.round((n || 10) * 1.2)), 'Questions') : to('goto', 'Practice/Questions', 'help', 'Open the questions', Math.max(5, Math.round((n || 10) * 1.2)), 'Questions');
  if (/\b(?:sums?|prescrib\w*|psa|drug charts?|calculations?)\b/.test(l)) return to('goto', 'Practice/Pharmacy', 'pill', 'Open Golden Hour', 10, 'Questions');
  if (/\bcalculators?\b/.test(l)) return to('goto', 'Tools/Calculators', 'calc', 'Open the calculators', 3, 'To-dos');
  if (/\b(?:cases?|write[- ]?ups?|log|logbook|clerk\w*|reflect\w*|portfolio|ward rounds?|clinics?|theatre|placement|bedside)\b/.test(l)) {
    const wr = /\bcases?\b|write|clerk|reflect|portfolio/.test(l), c = wr ? lhCase(l, tp, o) : null;
    return c ? to('caseopen', c.id, 'case', `Open “${c.title}”`, 15, 'Placement') : to('taskplace', String(text || ''), 'case', wr ? 'Start the write-up' : 'Log something from it', wr ? 15 : 3, 'Placement');
  }
  if (/\bx-?rays?\b|\becgs?\b|\bradiology\b|\bct\b/.test(l) && !tp) return to('goto', 'Links', 'link', 'Open your links', 15, 'Read');
  return tp ? to('topicopen', tp, 'book', 'Open ' + tp, 20, 'Story') : null;
}
// Which of their own cases a line is about: the topic by name, or a word of six letters or more that is in the title. Two that fit equally: none is guessed.
function lhCase(l, tp, o) {
  const cs = (o.cases || []).filter(c => c && c.id && c.title), words = l.match(/[a-z]{6,}/g) || [], dull = /^(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday|patient|placement|portfolio|reflect\w*|clerking|clinic|theatre|history|finish)$/, w = words.filter(x => !dull.test(x));
  const hit = cs.map(c => { const s = String(c.title).toLowerCase(), named = tp && ((o.topics ? o.topics(c.title) : []) || []).includes(tp); return [c, (named ? 3 : 0) + w.filter(x => s.includes(x)).length]; }).filter(x => x[1]).sort((a, b) => b[1] - a[1]);
  return hit.length && (hit.length === 1 || hit[0][1] > hit[1][1]) ? hit[0][0] : null;
}
if (typeof module !== 'undefined') module.exports = { lhLine, lhGo, lhDay, lhKey, lhLast };
