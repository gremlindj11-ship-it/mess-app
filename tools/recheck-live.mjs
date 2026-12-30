// Facts that students can see on the word of the self-run Qwen (tools/checkers.mjs, localSeat), for the approved Qwen to read again.
// A row drops off this list once Qwen has read it as it stands. Topics with a live story come first.
// Run: node tools/recheck-live.mjs [--max 300]   → prints content/open/<folder>:<rows>, ready for gemini-factcheck.yml's condition box.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import vm from 'node:vm';

const ROOT = new URL('..', import.meta.url), at = (p) => new URL(p, ROOT);
const max = process.argv.includes('--max') ? +process.argv[process.argv.indexOf('--max') + 1] : Infinity;
const ctx = {}; vm.runInNewContext(readFileSync(at('app/assets/stories.js'), 'utf8') + ';this.S=STORIES', ctx);
const LIVE = new Set(Object.keys(ctx.S)), list = [];
for (const d of readdirSync(at('content/open/'))) {
  const base = `content/open/${d}/`; if (!existsSync(at(base + 'consensus.csv'))) continue;
  const rows = [...readFileSync(at(base + 'consensus.csv'), 'utf8').matchAll(/^(\d+),agreed,"([^"]*)"/gm)].filter(m => m[2].split(' ').includes('local-qwen')).map(m => +m[1]);
  if (!rows.length) continue;
  const topic = existsSync(at(base + 'story.json')) ? JSON.parse(readFileSync(at(base + 'story.json'), 'utf8')).topic : '';
  list.push({ d, rows, live: LIVE.has(topic) });
}
list.sort((a, b) => b.live - a.live || a.d.localeCompare(b.d));
const total = list.reduce((n, x) => n + x.rows.length, 0), out = []; let left = max;
for (const x of list) { if (left <= 0) break; const r = x.rows.slice(0, left); left -= r.length; out.push(`content/open/${x.d}:${r.join(',')}`); }
console.log(out.join(' '));
console.error(`${total} facts rest on the self-run Qwen, ${list.filter(x => x.live).reduce((n, x) => n + x.rows.length, 0)} of them in live topics; ${max === Infinity ? total : Math.min(max, total)} listed`);
