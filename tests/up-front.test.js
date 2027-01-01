// Two rules for everything Mess loads or asks for (code-health 21 and 23, 21 Dec 2026). No browser needed.
// 1. Every request in the app has a time limit, so a dead connection ends in a plain message and never a spinner.
// 2. What a phone must download before Mess opens has a budget. Topic content (stories, evidence and so on) grows as topics go
//    live, so it has its own, looser one. No single code file over 20 KB compressed may join the up-front list: load it when opened.
//    Over budget? First ask whether the new file can load when it's needed (gameLoad in practice.js shows how). Raise a number only with a reason beside it.
const fs = require('fs'), path = require('path'), zlib = require('zlib');
const APP = path.join(__dirname, '..', 'app'), errs = [];
for (const f of fs.readdirSync(path.join(APP, 'js'), { recursive: true }).filter(f => f.endsWith('.js'))) {
  const src = fs.readFileSync(path.join(APP, 'js', f), 'utf8');
  for (const m of src.matchAll(/(?<![\w.$])fetch\(/g)) { let i = m.index + m[0].length, d = 1; while (d && i < src.length) { if (src[i] === '(') d++; if (src[i] === ')') d--; i++; } const call = src.slice(m.index, i); if (!/inTime\(|signal/.test(call)) errs.push(f + ': a request with no time limit, add ...inTime(seconds): ' + call.slice(0, 90)); }
}
const html = fs.readFileSync(path.join(APP, 'index.html'), 'utf8'), gz = (f) => zlib.gzipSync(fs.readFileSync(path.join(APP, f)), { level: 9 }).length;
const files = ['index.html', ...new Set([...html.matchAll(/<script[^>]*\ssrc="([^"]+)"|<link[^>]*rel="stylesheet"[^>]*href="([^"]+)"/g)].map(m => (m[1] || m[2]).replace(/\?.*/, '')).filter(f => !/^https?:/.test(f)))];
if (files.length < 20) errs.push('could not read the up-front list: ' + files.length);
const CONTENT = (f) => /^assets\//.test(f), KB = (n) => Math.round(n / 1024), sum = (l) => l.reduce((a, f) => a + gz(f), 0);
const code = files.filter(f => !CONTENT(f)), content = files.filter(CONTENT);
const BUDGET = { code: 450, content: 450 }, BIG = { 'styles.css': 34, 'js/topics.js': 24, 'js/story.js': 24, 'js/import.js': 27 }; // KB; on 21 Dec 2026 code was 429 and content 528. Content raised from 640 to 660 on 26 Dec 2026: it reached 643 when 534 more checked facts and the day's story rewrites went in (evidence.js is 244 KB of it). On 28 Dec 2026 evidence.js (256 KB) moved to load with a topic, so the limit came down to 480; content was then about 410. On 1 Jan 2027 it reached 484, so frozen-marks.js (80 KB) moved to load when a pack is made, and the limit came down to 450. Next step is the same for stories.js, not another raise
const c = KB(sum(code)), t = KB(sum(content)); console.log('up front: code ' + c + ' KB of ' + BUDGET.code + ', content ' + t + ' KB of ' + BUDGET.content);
if (c > BUDGET.code) errs.push('the code loaded up front is ' + c + ' KB, over its ' + BUDGET.code + ' KB budget'); if (t > BUDGET.content) errs.push('the content loaded up front is ' + t + ' KB, over its ' + BUDGET.content + ' KB budget');
for (const f of code) if (gz(f) > (BIG[f] || 20) * 1024) errs.push(f + ' is ' + KB(gz(f)) + ' KB up front; the limit for one file is ' + (BIG[f] || 20));
console.log('ERRS', errs); process.exit(errs.length ? 1 : 0);
