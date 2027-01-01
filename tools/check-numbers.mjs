// Content pipeline stage 5 (claude/content-pipeline.md): every statement with a figure (a number, dose, time, age, rate or
// proportion) must have the same figure in a SECOND saved source the register allows Mess to write from. Otherwise the
// row is held when the missing figure is a dose, a threshold or a time window (Sofia, 2 Dec): it stays out of evidence.js,
// items, links and stories. Any other missing figure had until 9 Dec to find a second source; the deadline has passed, so
// since 9 Dec every figure with no second source holds its row, whatever its kind.
//   node tools/check-numbers.mjs <topic folder>           writes <folder>/numbers.csv and says what it found
//   node tools/check-numbers.mjs <topic folder> --check   fails if numbers.csv is missing or out of date (the pipeline gate)
//   node tools/check-numbers.mjs --all [--dry]            every content/open topic with a statements.csv (--dry: say, write nothing);
//                                                        also writes content/open/figures-wanted.csv, every held row in one list
// A second source is any saved source of the same topic (its statements' sources and its queue.md row) other than the
// row's own, allowed for writing by content/rights.json, or marked "second" there (Wikipedia: a fixed version, saved only
// for this check; a match in it counts only once a reader has accepted it in numbers-review.csv, and it is never
// searched for a dose, a threshold or a time window). A figure counts as found when a sentence there has the same figure
// (with the same unit; a bare number only matches a bare number) and shares at least two content words with the statement
// besides units and the topic's name, so a "24 hours" about something else does not count. The sentence's address is written down so a reader can check it.
// This is a script check, not a judgement: a "found" figure still goes to the two checkers with the rest of the row.
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { join, basename } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { byId, maySave, maySecond, objs } from './rights.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url)), OPEN = join(ROOT, 'content', 'open'), SRC = join(ROOT, 'content', 'open-sources');
const args = process.argv.slice(2), has = (k) => args.includes(k);
const WORDS = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90, hundred: 100, thousand: 1000, half: 0.5, twice: 2, third: 3, quarter: 4 };
const ORDS = { first: 1, second: 2, third: 3, fourth: 4, fifth: 5, sixth: 6, seventh: 7, eighth: 8, ninth: 9, tenth: 10, eleventh: 11, twelfth: 12, thirteenth: 13, fourteenth: 14, fifteenth: 15, sixteenth: 16, seventeenth: 17, eighteenth: 18, nineteenth: 19, twentieth: 20, thirtieth: 30, fortieth: 40, fiftieth: 50 };
const TENS = { twenty: 20, thirty: 30, forty: 40, fifty: 50 };
// "twenty-first" and "twenty first" are 21, not 1: the compound is tried before the bare ordinal
const ORD = String.raw`\d+(?:st|nd|rd|th)|(?:twenty|thirty|forty|fifty)[- ](?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|` + Object.keys(ORDS).join('|');
const ordOf = (w) => { const x = w.toLowerCase(), c = /^(twenty|thirty|forty|fifty)[- ](\w+)$/.exec(x); return c ? TENS[c[1]] + ORDS[c[2]] : ORDS[x] ?? parseInt(x, 10); };
const UNIT = { '%': '%', 'per cent': '%', percent: '%', mg: 'mg', g: 'g', mcg: 'mcg', microgram: 'mcg', ml: 'ml', l: 'l', litre: 'l', mmol: 'mmol', mmhg: 'mmhg', kg: 'kg', cm: 'cm', mm: 'mm', h: 'hour', hr: 'hour', hour: 'hour', min: 'minute', minute: 'minute', second: 'second', day: 'day', week: 'week', month: 'month', year: 'year', time: 'time', fold: 'time', beat: 'beat', breath: 'breath', unit: 'unit', pregnancy: 'pregnancy', pregnancie: 'pregnancy', adult: 'adult', people: 'people', patient: 'patient', case: 'case' };
const unitOf = (w) => { if (!w) return ''; const x = w.toLowerCase().replace(/^-/, '').trim(); return UNIT[x] || UNIT[x.replace(/s$/, '')] || ''; };
const STOP = new Set('about above after again against also among because before being below between both could does doing during each from further have having into itself more most other over same should some such than that their them then there these they this those through under until very were what when where which while with would your people person patients patient often usually can may might will been the and for are not but has had its within least less around'.split(' '));
const UNITWORDS = new Set(Object.keys(UNIT).flatMap(k => [k, k + 's']));

// ---- figures in a statement ----
const norm = (n) => String(n).replace(/[·]/g, '.').replace(/,(?=\d{3}\b)/g, '').replace(/\.0+$/, '');
const NUM = String.raw`\d+(?:[.,·]\d+)?`, WORD = Object.keys(WORDS).join('|');
// the same figure written another way: full-width digits and signs (a Chinese abstract's 2.5％～7％), a tilde range, and a
// range with the unit on both ends ("70% to 80%") all read as the plain form ("2.5-7%", "70-80%")
export const clean = (text) => String(text).replace(/[０-９．]/g, c => String.fromCharCode(c.charCodeAt(0) - 0xFEE0)).replace(/％/g, '%')
  .replace(/[–—～〜]/g, '-').replace(/(\d)\s?%\s?(-|to)\s?(\d+(?:[.,·]\d+)?)\s?%/g, '$1 $2 $3%').replace(/(\d)\s?-\s?(\d)/g, '$1-$2');
const ONE_OF = /^(side|arm|leg|eye|ear|joint|knee|hip|shoulder|elbow|wrist|ankle|lung|kidney|breast|testicle|twin|nostril|limb|pupil)$/i; // not foot, finger or hand: those measure
// ...but not when it is a count that matters ("more than 1 joint", "1 joint or more"), a dose ("1 eye drop"), a ratio or range
// ("1 joint in 5", "1 arm to 2"), a measure, or "1 side effect"
const ONE_NOT_BEFORE = /(more than|at least|over|under|fewer than|less than|up to|only|exactly|[>≥<≤=])\s*$/i, ONE_NOT_AFTER = /^\s*(effects?|drops?|sprays?|puffs?|or more|or fewer|long|above|below|breadth|width|tip|length|(in|to|per|of|out of|or)\s+\d)\b|^\s*[-\/:\d]/i;
// "1) list the tests; 2) treat" and "(1) relapsing (2) other" number a list, and "section 2(3)" numbers a law. A score's points, "swelling (2),
// vomiting (1)", and a figure that ends a bracket, "(ratio (INR) above 1.5)", are figures
function listNumber(t, at, num) {
  if (!/^\d+$/.test(num)) return false;
  const lead = t.slice(0, at);
  if (/\(\s*$/.test(lead)) { if (/\b(sub-?sections?|sections?|paragraphs?|regulations?|articles?)\s+(\d+[A-Z]?\s?)?\(\s*$/i.test(lead)) return true;
    const run = [...t.matchAll(/\(\s*(\d+)\)/g)].map(m => +m[1]); return run.length > 1 && run.every((n, i) => n === i + 1); }
  let open = 0; for (const c of lead) { if (c === '(') open++; else if (c === ')' && open) open--; }
  return !open && /(^|[;:,.]|\b(and|or))\s*$/i.test(lead);
}
// Names written with digits, not figures (31 Dec 2026): a translocation "t(9;22)", a chromosome and its bands "chromosome 13q14.2", a virus
// type "HPV types 16 and 18", a grade "CIN 2 or 3". They held rows for a second source that could never disagree. Each is blanked out
// at its own length, so nothing round it moves. A number after "and" is only part of the name when no unit or share follows it
// ("chromosome 21 and 95% of cases" keeps its 95%).
// Independent review, 31 Dec 2026: "stage 3, 5mg daily", "type 1, 4 tests a day", "HPV 3 doses" and "aged over 45, X-ray" must keep their figures, so
// a comma item counts only in a list that ends in "and" or "or", nothing with a unit or a counted noun after it is a name, and only real HPV types are.
const UNITS = Object.keys(UNIT).filter(k => /^[a-z]+$/.test(k)).join('|');
const COUNTED = 'cycles?|doses?|tablets?|tests?|cop(?:y|ies)|repeats?|courses?|injections?|puffs?|drops?|samples?|episodes?|attacks?|visits?|scans?|readings?|points?|sessions?|treatments?|times|other|more|further|types?|strains?|women|men|children|babies|adults|patients?|people|cases?|(?:two-|three-)?(?:hour|dai|week|month|year)ly';
const SOLO = String.raw`(?![A-Za-z\d]|[.,·]\d|\s?(?:%|per cent|percent)|[-\s]*(?:${UNITS})s?\b|[-\s]+(?:${COUNTED})\b)`;
const NEXT = String.raw`(?![A-Za-z\d]|[.,·]\d|\s?(?:%|per cent|percent)|[-\s]*(?:${UNITS})s?\b|[-\s]+(?:in|of|out of|to|per|or more|fold|${COUNTED})\b|\/|\s?-\s?\d)`;
const LIST = (n) => String.raw`${n}${SOLO}(?:(?:(?:\s?,\s?${n})*,?\s(?:and|or)\s|\s?-\s?|\sto\s|\/)${n}${NEXT})?`;
const HPVS = '(?:6|11|16|18|31|33|35|39|45|51|52|56|58|59|66|68)';
const NAMES = [String.raw`\b4[5-9],\s?X[XYO]*\b(?![-\s]?ray)`, String.raw`\b(?:[Gg]rade|[Ss]tage|[Tt]ype)s?\s${LIST('[1-5]')}`, String.raw`\b[Tt]risom(?:y|ies)\s${LIST(String.raw`\d{1,2}`)}`,
  String.raw`\b(?:t|inv|del|dup)\s?\(\s?(?:\d{1,2}|[XY])(?:[pq][\d.]*)?(?:\s?;\s?(?:\d{1,2}|[XY])(?:[pq][\d.]*)?)*\s?\)(?:\s?\([pq][\d.]*(?:;[pq][\d.]*)*\))?`,
  String.raw`\bchromosomes?\s${LIST(String.raw`\d{1,2}(?:[pq]\d*(?:\.\d+)?)?`)}`, String.raw`(?<![\w.])\d{1,2}[pq]\d+(?:\.\d+)?\b`,
  String.raw`\b(?:HPV|human papillomavirus(?:\s\(HPV\))?)[-\s](?:types?\s)?${LIST(HPVS)}`, String.raw`\bCIN\s?${LIST(String.raw`(?:CIN\s?)?[1-3]`)}`].map(x => new RegExp(x, 'g'));
// a dash straight after a blanked name ("type 2 – 90% of cases") goes too, or the figure behind it would not be read
const unname = (t) => NAMES.reduce((x, re) => x.replace(re, m => ' '.repeat(m.length)), t).replace(/( {4,})-(?=\d)/g, '$1 ');
// Figures spelled out (31 Dec 2026): "sixty per cent", "twenty-five" and "a two-week period" passed with nobody looking for a second source.
// Only a whole number phrase is turned into digits ("one hundred and twenty mg" is 120, never 20), and a bare "one" or "two" stays a word.
// The two-week wait is a referral's name, not a figure. Independent review the same day: ranges joined by hyphens, hundreds, "three
// five-day courses", halves and capitals.
const ONEWORD = 'one|two|three|four|five|six|seven|eight|nine', TEENWORD = 'ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen', TENWORD = 'twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety';
const UNDER100 = `(?:(?:${TENWORD})-(?:${ONEWORD})|(?:${TENWORD}) (?:${ONEWORD})(?!-)|${TENWORD}|${TEENWORD}|${ONEWORD})`, PERCENT = String.raw`(?:%|[- ]per[- ]?cent\b| percent\b)`;
const big = (m) => m.replace(new RegExp(`\\b(${UNDER100}|a) (hundred|thousand)\\b`, 'gi'), (_, a, h) => (/^a$/i.test(a) ? 1 : wordValue(a)) * WORDS[h.toLowerCase()]);
const wordValue = (w) => w.toLowerCase().split(/[- ]/).reduce((n, x) => n + WORDS[x], 0);
const spelled = (text) => { const g = (r) => new RegExp(r, 'gi'); let t = text.replace(/[\u2010\u2011]/g, '-').replace(/\u00a0/g, ' ');
  t = t.replace(g(`\\b(?!one-to-one\\b)(${UNDER100})-(to|or|and|in)-(?=(?:${UNDER100}|a|\\d)\\b)`), '$1 $2 ');
  // "two thousand five hundred" is 2500; two numbers side by side ("one hundred and two hundred") are read one at a time
  t = t.replace(g(`\\b(?:${UNDER100}|a) (?:hundred|thousand)(?:(?: and)? (?:hundred|thousand|${UNDER100}))*\\b(?! in \\d)`), (m) => { let sum = 0, cur = 0, last = 0;
    for (const w of m.toLowerCase().split(/[- ]/)) { if (w === 'and') continue; if (w === 'thousand') { if (last === 1000) return big(m); sum += cur * 1000; cur = 0; last = 1000; } else if (w === 'hundred') { if (cur >= 100) return big(m); cur *= 100; last = 100; } else cur += w === 'a' ? 1 : WORDS[w]; }
    return String(sum + cur); });
  t = t.replace(g(`\\b(${UNDER100}|\\d+)(?:-| )and(?:-| )a(?:-| )half(?=${PERCENT}|[- ](?:minute|hour|day|week|month|year)s?\\b)`), (_, a) => (/\d/.test(a) ? +a : wordValue(a)) + '.5');
  t = t.replace(g(`\\b(${UNDER100})( to | or | and |-)(${UNDER100}|\\d+(?:\\.\\d+)?)(?=${PERCENT})`), (m, a, sep, b) => sep === '-' && new RegExp(`^(?:${TENWORD})$`, 'i').test(a) && new RegExp(`^(?:${ONEWORD})$`, 'i').test(b) ? m : wordValue(a) + (/or|and/i.test(sep) ? '%' + sep : ' to ') + (/\d/.test(b) ? b : wordValue(b)));
  t = t.replace(g(`\\bhalf(?: a)?(?=${PERCENT})`), '0.5');
  t = t.replace(g(`\\b(${UNDER100})(?=${PERCENT})`), (_, a) => String(wordValue(a))).replace(g(String.raw`(\d)(?:[- ]per[- ]?cent|\s?percent)\b`), '$1 per cent');
  t = t.replace(g(`\\b(${UNDER100})-(?=(?:second|minute|hour|day|week|month|year|mg|ml|mcg|microgram|milligram|gram|unit)s?\\b)`), (m, a, at, all) => /^two-week[- ](wait|rule|referral|pathway)/i.test(all.slice(at)) ? m : wordValue(a) + ' ');
  t = t.replace(g(`\\b(?:${TENWORD})(?:-(?:${ONEWORD})| (?:${ONEWORD})(?!-))\\b`), (m) => String(wordValue(m)));
  return t.replace(g(`\\b(${UNDER100}) in (?=\\d)(?!(?:19|20)\\d\\d\\b)`), (_, a) => wordValue(a) + ' in '); };
export function figures(text) {
  const t = spelled(unname(' ' + clean(text) + ' ')), out = [], seen = new Set();
  const push = (value, unit, raw, ordinal) => { const k = value + '|' + unit + (ordinal ? '|ord' : ''); if (!seen.has(k)) { seen.add(k); out.push({ value, unit, raw: raw.trim(), ...(ordinal ? { ordinal: true } : {}) }); } };
  // digits: 24, 4.2, 4·5, 70-80, 70 to 80, 1:100, 2 in 100, 140/90, 300mg, 24h, 6 months; not part of a name (SGLT2, B12, COVID-19, type 2)
  const re = new RegExp(String.raw`(?<![A-Za-z0-9-])(${NUM})(?:\s?(-|to|\/|:|in every|in|out of)\s?(${NUM}))?(?:\s?(%|per cent)|(?:\s?|-)([A-Za-z]+))?`, 'g');
  for (const m of t.matchAll(re)) {
    const before = t.slice(Math.max(0, m.index - 6), m.index).toLowerCase();
    if (/(type|stage|grade|class|nyha)\s$/.test(before) && !m[3]) continue;
    if (/\b(fig\.?|figure|table|box|ref\.?|step|phase)\s$/i.test(t.slice(Math.max(0, m.index - 8), m.index))) continue; // a label such as Figure 7, not a figure
    if (/^(999|111|112|911)$/.test(m[1]) && !m[3]) continue; // phone numbers, not figures
    // not figures (30 Dec 2026): a list's own numbering ("3) list the tests", "(2)"), a vaccine's name ("6-in-1"), the year in a law's title,
    // and "1 or both eyes". A numbered list of learning aims once stood as the "second source" for day 2, 3 and 5 of alcohol withdrawal
    const start = m.index, rest = t.slice(start + m[1].length), lead = t.slice(0, start);
    if (!m[3] && /^\)/.test(rest) && listNumber(t, start, m[1])) continue;
    if (/^-in-(1|one)\b/i.test(rest) || /^-lead\b/i.test(rest)) continue; // a vaccine's or a test's name (12-lead ECG)
    if (!m[3] && /^(1[89]|20)\d\d$/.test(m[1]) && /\b(Act|Regulations|Order|Rules)\s\(?$/.test(lead)) continue;
    if (m[1] === '1' && !m[3] && /^ or both\b/i.test(rest)) continue;
    // "a sample from 1 of the kidneys" (31 Dec 2026): 1 of a named pair, the same ordinary English
    if (m[1] === '1' && !m[3] && /^ of (the|your|their|his|her) (sides|arms|legs|eyes|ears|knees|hips|shoulders|elbows|wrists|ankles|lungs|kidneys|breasts|testicles|twins|nostrils)\b/i.test(rest) && !ONE_NOT_BEFORE.test(lead)) continue;
    // a bare "1" before a body part or "side" is ordinary English, as a bare "one" is (the NHS writes "1 arm", "1 side", "1 joint");
    // "1 mg", "1 hour", "1 in 5" and "1 to 2 joints" are still figures
    if (m[1] === '1' && !m[3] && !m[4] && m[5] && ONE_OF.test(m[5]) && t[m.index + 1] === ' ' && !ONE_NOT_BEFORE.test(t.slice(Math.max(0, m.index - 14), m.index)) && !ONE_NOT_AFTER.test(t.slice(m.index + m[0].length))) continue;
    if (m[5] && /^[a-z]/i.test(m[5]) && !unitOf(m[5]) && /^[A-Z0-9]/.test(m[5]) && t[m.index + m[1].length] !== ' ') continue; // a name like 4C
    const sep = m[2] ? (/^(-|to)$/.test(m[2]) ? '-' : '/') : '', v = m[3] ? norm(m[1]) + sep + norm(m[3]) : norm(m[1]);
    const unit = m[4] ? '%' : unitOf(m[5]);
    // "day 2", "week 6", "days 2 to 3": the unit stands first, so it is a point in time, as "the second day" is (30 Dec 2026)
    const lead2 = !unit && !/^\d{4}$/.test(m[1]) && /(?<!\d[\s-])\b(hour|day|week|month|year)s?\s$/i.exec(lead); if (lead2) { push(v, unitOf(lead2[1]), `${lead2[0]}${m[1]}${m[3] ? ` ${m[2]} ${m[3]}` : ''}`, true); continue; }
    push(v, unit, m[0].slice(0, unit || !m[5] ? m[0].length : m[0].length - m[5].length));
  }
  // number words: "four hours", "two to three days", "one in five", "five-fold", "twice", "a third"
  const wre = new RegExp(String.raw`\b(${WORD})(?:\s+(to|in(?:\s+every)?|out of)\s+(${WORD}|${NUM}))?(?:(-fold)|\s+([A-Za-z]+))?\b`, 'gi');
  for (const m of t.matchAll(wre)) {
    const a = WORDS[m[1].toLowerCase()], b = m[3] ? (WORDS[m[3].toLowerCase()] ?? Number(norm(m[3]))) : null;
    const unit = m[4] ? 'time' : unitOf(m[5]);
    if (/^(twice)$/i.test(m[1])) { push('2', 'time', m[0]); continue; }
    if (/^(third|quarter|half)$/i.test(m[1]) && !/\b(a|one)\s+$/i.test(t.slice(Math.max(0, m.index - 4), m.index))) continue;
    if (!b && !unit && !/^(third|quarter|half)$/i.test(m[1])) continue; // a bare "one" or "two" is ordinary English
    push(b != null ? `${a}${/^to$/i.test(m[2]) ? '-' : '/'}${b}` : /^(third|quarter|half)$/i.test(m[1]) ? `1/${a === 0.5 ? 2 : a}` : String(a), unit, m[0]);
  }
  // ordinal time windows: "the sixth week", "between the fourth and twelfth weeks" (both ends, one shared unit; review on #378)
  const ore = new RegExp(String.raw`\b(${ORD})(?:(?:\s+(?:hour|day|week|month|year)s?)?(?:\s+(?:and|to|or)\s+|\s*-\s*)(?:the\s+)?(${ORD}))?\s+(hour|day|week|month|year)s?\b`, 'gi');
  for (const m of t.matchAll(ore)) { const a = ordOf(m[1]), b = m[2] ? ordOf(m[2]) : null, v = b != null ? `${a}-${b}` : String(a), u = unitOf(m[3]);
    // an ordinal is its own figure (a point in time), kept apart from a plain figure of the same value (a duration): each needs its own second source
    push(v, u, m[0], true); }
  return out;
}
// content words for the "same subject" test: not units, not numbers, not stop words, not the topic's own name
export const tokens = (s, skip = new Set()) => new Set((String(s).toLowerCase().match(/[a-z]{5,}/g) || []).filter(w => !STOP.has(w) && !UNITWORDS.has(w) && !skip.has(w)));
// What kind of figure: someone might act on a dose, a threshold or a time window, so those are held at once when no second
// source has them; other figures (how common, how often) had until 9 Dec (Sofia, 2 Dec) and are held too since then.
const THRESH = /(turn|turns|above|below|over|under|at least|more than|less than|greater than|higher than|lower than|up to|or more|or higher|or above|or over|or lower|or less|target|threshold|aged|age|>|<|≥|≤)\s*$/i;
const AFTER_THRESH = /^\s*(or (more|higher|above|over|lower|less|below)|and (over|above))/i;
const WINDOW = /(within|first|after|before|for|up to|less than|more than|every|by|until|lasting|in the|at least|over|under|next)\s*$/i;
const esc = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
export function kindOf(fig, text) {
  // where the figure stands: the first place its number appears on its own (not inside a bigger number such as a year)
  const t = clean(text), lead = fig.raw.split(/\s/)[0], m = new RegExp('(?<![\\d.])' + esc(lead) + '(?![\\d])').exec(t), i = m ? m.index : Math.max(0, t.indexOf(lead)), before = t.slice(Math.max(0, i - 30), i), after = t.slice(i + fig.raw.length, i + fig.raw.length + 20);
  if (['mg', 'g', 'mcg', 'ml', 'l', 'unit'].includes(fig.unit) || /\b(dose|doses|daily|tablets?)\b|\btimes? (a|per) (day|week)\b/i.test(before + after)) return 'dose';
  // a share of patients or cases ("more than 90% of patients", "over 80% of cases") says how common something is: nobody
  // acts on it as a cut-off (second-sources pipeline, decision 3, 11 Dec). Ages and lab cut-offs stay thresholds.
  if (fig.unit === '%' && /\b(survival|survive|prevalence|incidence|recur\w*|mortality|cure)\b[^.;]{0,20}$/i.test(before)) return 'other';
  if (fig.unit === '%' && SHARE.test(t.slice(i + fig.raw.length, i + fig.raw.length + 60))) return 'other';
  if (['mmhg', 'mmol', 'cm', 'mm'].includes(fig.unit) || /\b(turn|turns|turned|aged|age|over|under)\s*$/i.test(before) || (/\//.test(fig.value) && fig.value.split('/').every(x => Number(x) >= 40)) || THRESH.test(before) || AFTER_THRESH.test(after) || (fig.unit === '%' && /\b(risk|qrisk|score|target|reduction|fall|drop)\b[^.]{0,25}$/i.test(before))) return 'threshold';
  // any span of hours, days, weeks or months may be a window someone acts on ("in 4 weeks", "within the last 24 hours",
  // "7 days apart", "a 6-week course"), so all of them count; years only with a window word on either side
  if (['hour', 'minute', 'second', 'day', 'week', 'month'].includes(fig.unit)) return 'time window';
  // an ordinal year ("the first year of life") is a window like an ordinal week
  if (fig.unit === 'year' && (fig.ordinal || new RegExp(String.raw`^(${ORD})\b`, 'i').test(fig.raw))) return 'time window';
  if (fig.unit === 'year' && (WINDOW.test(before) || /^\s*(later|after|apart|course|of (treatment|follow))/i.test(after))) return 'time window';
  return 'other';
}
const SHARE = /^\s*of\s+(?:all\s+|the\s+|these\s+|those\s+)?(?:[a-z-]+\s+){0,3}?(patients|people|cases|cancers|tumou?rs|carcinomas|lymphomas|malignancies|women|men|children|adults|babies|individuals|deaths|infections|episodes|survivors|those)\b/i;
const ACT = new Set(['dose', 'threshold', 'time window']);
export function inSentence(fig, sentence) {
  // same value; and the same unit when either side gives one (a bare 24 is not "24 hours"; "24/7" is not "24")
  // same value and the same unit; the one exception is a blood pressure pair (140/90), which a source may give with or
  // without mmHg. A statement's bare "80" never matches a source's "80 mg".
  return figures(sentence).some(f => f.value === fig.value && (f.unit === fig.unit || (/\//.test(f.value) && [f.unit, fig.unit].every(u => !u || u === 'mmhg'))));
}

// a near match (second-sources pipeline, decision 2, 11 Dec): the source gives a range that holds the statement's figure
// (row "5%", source "3-5%"; row "about 90%", source "85-95%"). Same unit only. It never stands for a dose, threshold or
// time window, and it counts only once a reader has accepted that sentence in numbers-review.csv.
const span = (v) => { const p = String(v).split('-').map(Number); return p.length === 2 && p.every(Number.isFinite) ? p : p.length === 1 && Number.isFinite(p[0]) ? [p[0], p[0]] : null; };
export function nearIn(fig, sentence) {
  const a = span(fig.value); if (!a || /\//.test(fig.value)) return false;
  return figures(sentence).some(f => { const b = span(f.value); return b && f.unit === fig.unit && b[0] < b[1] && b[0] <= a[0] && a[1] <= b[1] && f.value !== fig.value; });
}
// ---- sources of a topic ----
// Sources the second-source finder (tools/find-seconds.mjs) saved for a topic sit in its "(figures)" row of queue.md. They were
// saved because they carry the figure, so a match in one never counts on shared words alone: like Wikipedia, it waits for the
// judge (tools/check-seconds.mjs, two checker seats). A source also named in the topic's writing row is not affected.
export function finderOnly(queueText, folder) {
  const lines = String(queueText).split('\n').filter(l => new RegExp(`^\\|\\s*${folder}\\s*\\|`).test(l)), ids = (l) => (l.split('|')[3] || '').split(/[\s,]+/).map(x => x.replace(/`/g, '').trim()).filter(x => /^[a-z0-9-]+$/.test(x));
  const other = new Set(lines.filter(l => !/\(figures\)/.test(l.split('|')[2] || '')).flatMap(ids));
  return new Set(lines.filter(l => /\(figures\)/.test(l.split('|')[2] || '')).flatMap(ids).filter(id => !other.has(id)));
}
const finderIds = (folder) => { const q = join(OPEN, 'queue.md'); return existsSync(q) ? finderOnly(readFileSync(q, 'utf8'), folder) : new Set(); };
function queueSources(folder) {
  const q = join(OPEN, 'queue.md'); if (!existsSync(q)) return [];
  // every row for the folder counts (its writing row and any second-source row further down)
  const lines = readFileSync(q, 'utf8').split('\n').filter(l => new RegExp(`^\\|\\s*${folder}\\s*\\|`).test(l));
  return lines.flatMap(line => (line.split('|')[3] || '').split(/[\s,]+/).map(x => x.replace(/`/g, '').trim()).filter(x => /^[a-z0-9-]+$/.test(x)));
}
let docs = {}, SRCS = [SRC];
// A sentence kept as an article's account of UK guidance (its number is in the block's "g", see fetch-open.mjs) is never a second
// source: the line it would back need not say "UK guidance".
const ukg = (b, k) => (b.g || []).includes(k + 1);
const doc = (id) => { if (!(id in docs)) { const f = SRCS.map(d => join(d, id + '.json')).find(existsSync); docs[id] = f ? JSON.parse(readFileSync(f, 'utf8')) : null; } return docs[id]; };
const allowed = (d) => !!d && maySave(byId(d.register));
// a source marked "second" in the register (Wikipedia): anyone can edit it, so no match from it counts until a reader accepts it
const secondOnly = (where) => { const d = doc(String(where).split(' ')[0]); return !!d && maySecond(byId(d.register)); };

// ---- a second source must be a different document saying it for itself (rule K, 30 Dec 2026) ----
// The NHS saves one page under several addresses (a tab each), and GOV.UK repeats a sentence across a guideline's chapters. Neither is
// a second source. Two saved sources are the same text when they have the same address, or at least 60% of the longer sentences of the
// shorter one are in the other. And whatever the page, a sentence that is word for word in the statement's own quote is the first
// source again.
const plainWords = (s) => String(s).toLowerCase().replace(/[^a-z0-9%.]+/g, ' ').replace(/\.(?!\d)/g, ' ').replace(/\s+/g, ' ').trim();
export const SAME_SHARE = 0.6, LONG = 8;
const longOf = (d) => d.longs ||= new Set((d.blocks || []).flatMap(b => (b.s || []).map(plainWords)).filter(s => s.split(' ').length >= LONG));
export function sameText(a, b) {
  if (!a || !b) return false; if (a === b) return true;
  const at = (d) => String(d.url || '').replace(/^https?:\/\/(www\.)?/, '').replace(/[?#].*$/, '').replace(/\/+$/, '').toLowerCase(); if (at(a) && at(a) === at(b)) return true;
  const [x, y] = [longOf(a), longOf(b)].sort((p, q) => p.size - q.size); if (x.size < 3) return false;
  return [...x].filter(s => y.has(s)).length / x.size >= SAME_SHARE;
}
export const sameSentence = (sentence, quote) => { const s = plainWords(sentence), q = plainWords(quote); return s.split(' ').length >= 5 && (` ${q} `.includes(` ${s} `) || (q.split(' ').length >= 5 && ` ${s} `.includes(` ${q} `))); };

// sources and also are for the tests: another folder of saved sources to look in first, and ids to add to the topic's pool.
export function checkTopic(dir, { sources = '', also = [] } = {}) {
  if (sources || SRCS.length > 1) { docs = {}; SRCS = sources ? [sources, SRC] : [SRC]; }
  const folder = basename(dir), rows = objs(readFileSync(join(dir, 'statements.csv'), 'utf8'));
  // numbers-review.csv: a reader's verdict on a match the script found (row, figure, where, verdict=rejected, why). A rejected
  // match never counts; the script then looks for the next best sentence.
  const review = existsSync(join(dir, 'numbers-review.csv')) ? objs(readFileSync(join(dir, 'numbers-review.csv'), 'utf8')) : [];
  const rejected = new Set(review.filter(r => r.verdict === 'rejected').map(r => `${r.row}|${r.figure}|${r.where}`));
  // a dose, threshold or time window is only found when a reader has accepted the match (verdict=accepted): a script match
  // on shared words alone is too loose to release a figure someone might act on (review, 5 Dec)
  const accepted = new Set(review.filter(r => r.verdict === 'accepted').map(r => `${r.row}|${r.figure}|${r.where}`));
  const pool = [...new Set([...rows.map(r => r.source_id), ...queueSources(folder), ...also])].filter(id => allowed(doc(id)));
  const byFinder = finderIds(folder); for (const r of rows) byFinder.delete(r.source_id);
  const seen = {}, same = (a, b) => seen[`${a}|${b}`] ??= sameText(doc(a), doc(b));
  const out = [];
  rows.forEach((r, i) => {
    const text = [r.subject, r.relation, r.object].join(' '), figs = figures(text);
    if (!figs.length) return;
    const skip = new Set(String(rows[0]?.topic || '').toLowerCase().match(/[a-z]{5,}/g) || []), words = tokens(text, skip), found = [], missing = [];
    for (const f of figs) {
      // the best sentence: most content words shared with the statement (at least two), unless a reader rejected it
      f.kind = kindOf(f, text);
      // Wikipedia and Wikidata never stand as the second source for a dose, a threshold or a time window (Sofia, 7 Dec)
      const from = (ACT.has(f.kind) ? pool.filter(id => !maySecond(byId((doc(id) || {}).register))) : pool).filter(id => id !== r.source_id && !same(r.source_id, id)), again = (sen) => sameSentence(sen, r.source_quote);
      let where = '', best = 1;
      // a sentence a reader found and accepted counts even when the script ranked another higher (or none: a source may say
      // "BP" where the statement says "blood pressure"), as long as it is in the pool, not the row's own source, has the figure and
      // no reader rejected that same sentence (a rejection always wins)
      const named = review.find(v => v.verdict === 'accepted' && v.row === String(i + 2) && v.figure === f.raw && !rejected.has(`${v.row}|${v.figure}|${v.where}`) && (() => {
        const [id, at] = String(v.where).split(' '), m = /^(b\d+)\.s(\d+)$/.exec(at || ''), d = id !== r.source_id && from.includes(id) && doc(id);
        const b = m && d && (d.blocks || []).find(x => x.at === m[1]); const sen = b && !ukg(b, Number(m[2]) - 1) && (b.s || [])[Number(m[2]) - 1] || ''; return !!(b && !again(sen) && (inSentence(f, sen) || (!ACT.has(f.kind) && nearIn(f, sen)))); })());
      if (named) { where = named.where; best = Infinity; }
      if (!named) for (const id of from.filter(id => id !== r.source_id)) for (const b of doc(id).blocks || []) (b.s || []).forEach((s, k) => {
        if (ukg(b, k) || !inSentence(f, s) || again(s)) return; const at = `${id} ${b.at}.s${k + 1}`; if (rejected.has(`${i + 2}|${f.raw}|${at}`)) return;
        // shared content words come from the sentence itself (a section heading would let unrelated sentences under it count)
        const n = [...tokens(s, skip)].filter(w => words.has(w)).length; if (n > best) { best = n; where = at; } });
      if (!where && !named && !ACT.has(f.kind)) { let nb = 1; for (const id of from.filter(id => id !== r.source_id)) for (const b of doc(id).blocks || []) (b.s || []).forEach((s, k) => {
        if (ukg(b, k) || !nearIn(f, s) || again(s)) return; const at = `${id} ${b.at}.s${k + 1}`; if (rejected.has(`${i + 2}|${f.raw}|${at}`)) return;
        const n = [...tokens(s, skip)].filter(w => words.has(w)).length; if (n > nb) { nb = n; f.near = at; } }); }
      if (where && (ACT.has(f.kind) || secondOnly(where) || byFinder.has(String(where).split(' ')[0])) && !accepted.has(`${i + 2}|${f.raw}|${where}`)) { f.unreviewed = where; where = ''; }
      (where ? found : missing).push(where ? `${f.raw} (${where})` : `${f.raw} [${f.kind}]${f.unreviewed ? ` (match to review: ${f.unreviewed})` : f.near ? ` (near match to review: ${f.near})` : ''}`); if (!where) f.missing = true;
    }
    out.push({ row: i + 2, figures: figs.map(f => f.raw).join('; '), result: !missing.length ? 'found' : 'held', kinds: figs.map(f => f.kind).join('; '), found: found.join('; '), missing: missing.join('; '), statement: text.replace(/\s+/g, ' ').trim() });
  });
  return { folder, pool, out };
}
const COLS = ['row', 'figures', 'kinds', 'result', 'found', 'missing', 'statement'];
const q = (s) => /[",\n]/.test(String(s)) ? '"' + String(s).replace(/"/g, '""') + '"' : String(s);
const render = (out) => [COLS.join(','), ...out.map(o => COLS.map(c => q(o[c] ?? '')).join(','))].join('\n') + '\n';

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) main();
function main() {
const dirs = has('--all') ? readdirSync(OPEN, { withFileTypes: true }).filter(e => e.isDirectory() && existsSync(join(OPEN, e.name, 'statements.csv'))).map(e => join(OPEN, e.name)) : args.filter(a => !a.startsWith('--'));
if (!dirs.length) { console.log('usage: node tools/check-numbers.mjs <topic folder> [--check] | --all'); process.exit(1); }
let bad = 0; const wanted = [];
for (const dir of dirs) {
  const { folder, pool, out } = checkTopic(dir), f = join(dir, 'numbers.csv'), text = render(out), held = out.filter(o => o.result === 'held');
  if (has('--check')) {
    if (!existsSync(f) || readFileSync(f, 'utf8') !== text) { console.log(`✗ ${folder}/numbers.csv is missing or out of date: run node tools/check-numbers.mjs ${dir}`); bad++; }
    else console.log(`✓ ${folder}: ${out.length} rows with figures, ${held.length} held`);
    continue;
  }
  if (!has('--dry')) writeFileSync(f, text);
  console.log(`✓ ${folder}/numbers.csv: ${out.length} rows with figures, ${out.length - held.length} found in a second source, ${held.length} held (a figure with no second source) (sources of this topic searched: ${pool.length})`);
  held.forEach(o => console.log(`  held row ${o.row}: no second source for ${o.missing}`));
  held.forEach(o => wanted.push({ topic: folder, row: o.row, missing: o.missing, statement: o.statement }));
}
// figures-wanted.csv: every held figure in one list, the work list for finding second sources (second-sources pipeline, step 1)
if (has('--all') && !has('--dry') && !has('--check')) { const W = ['topic', 'row', 'missing', 'statement'];
  writeFileSync(join(OPEN, 'figures-wanted.csv'), [W.join(','), ...wanted.map(o => W.map(c => q(o[c] ?? '')).join(','))].join('\n') + '\n');
  console.log(`figures-wanted.csv: ${wanted.length} held rows in ${new Set(wanted.map(w => w.topic)).size} topics`); }
process.exit(bad ? 1 : 0);
}
