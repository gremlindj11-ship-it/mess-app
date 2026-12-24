// The right answers must not favour one letter across all live questions. Until 23 Dec 2026 every topic's first question had
// its answer at A, so a third of the five-option answers sat at A and a tenth at E: guessing A paid. The check inside one
// topic (tests/questions.test.js) could not see that.
const { readFileSync } = require('node:fs');
const vm = require('node:vm');

const c = {}; vm.runInNewContext(readFileSync('app/assets/items.js', 'utf8') + ';this.out = ITEMS', c);
// How often the answer sits at each place, for each number of options.
const places = (items) => { const n = {}; for (const t of Object.values(items)) for (const q of t.questions) { const k = q.options.length; (n[k] = n[k] || Array(k).fill(0))[q.options.findIndex(o => o.role === 'key')]++; } return n; };
// Too few questions say nothing about a pattern, so a group is judged from 60 up. Fair is an equal share; allow 40% either way.
const uneven = (n) => Object.entries(n).filter(([, at]) => at.reduce((a, b) => a + b, 0) >= 60).filter(([, at]) => { const fair = at.reduce((a, b) => a + b, 0) / at.length; return at.some(x => x > fair * 1.4 || x < fair * 0.6); }).map(([k, at]) => `${k}-option answers sit at ${at.map((x, i) => 'ABCDE'[i] + ' ' + x).join(', ')}`);

const bad = [], live = places(c.out);
if (!Object.values(live).flat().some(Boolean)) bad.push('no live questions read');
if (!uneven({ 5: [34, 27, 19, 13, 10] }).length) bad.push('the check does not catch the spread it was written for');
bad.push(...uneven(live).map(x => x + ': see KEYPLACE in tools/check-questions.mjs'));
if (bad.length) { console.log('✗ answer spread:\n  ' + bad.join('\n  ')); process.exit(1); }
console.log('✓ answer spread: no letter is favoured across the live questions');
