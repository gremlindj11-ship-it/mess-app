// Checker scorecard (content pipeline v3, improvement 2). Every checker run carries planted faults; this reads the planted-fault
// results from the fact-check runs in mess-app's Actions (gemini-factcheck.yml) and keeps one line per checker run in
// content/open/checker-scorecard.csv, then writes content/open/checker-scorecard.md: per task and model, how many planted
// faults it was shown and how many it let through, with a drift flag when its recent miss rate rises.
// A checker that misses planted faults is already refused run by run (nothing it read is saved); the scorecard shows the trend,
// so a model that is getting worse, or a new model version, is seen before it costs a day of reads.
//   node tools/scorecard.mjs [--pages 5] [--refresh]     needs the gh command line (the logs are fetched with gh api); adds new runs only
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { objs } from './rights.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url)), CSV = join(ROOT, 'content', 'open', 'checker-scorecard.csv'), MD = join(ROOT, 'content', 'open', 'checker-scorecard.md');
const REPO = 'gremlindj11-ship-it/mess-app';
export const C = ['run', 'date', 'topic', 'task', 'provider', 'model', 'plants', 'missed', 'result', 'items', 'requests', 'tokens_in', 'tokens_out', 'thinking'];
const cq = (s) => /[",\n]/.test(String(s ?? '')) ? '"' + String(s ?? '').replace(/"/g, '""') + '"' : String(s ?? '');

// One run's log → one line per folder and kind it checked
export function parse(log, run, date) {
  const out = [], provider = ((/\bPROVIDER: (\S+)/.exec(log) || [])[1] || '').trim();
  const groups = log.split(/##\[group\](?=content\/)/).slice(1);
  for (const g of groups) {
    const head = /^(content\/\S+) (\S+)/.exec(g); if (!head) continue;
    const body = g.split('##[endgroup]')[0], topic = head[1].replace(/^content\/open\/?/, '') || 'all', task = head[2];
    const model = ((/ with (@?[\w./@-]+(?::[\w.-]+)?)/.exec(body) || /\(model ([\w./:@-]+)/.exec(body) || [])[1] || '').trim();
    let m, plants = '', missed = '', result = '';
    if ((m = /caught (\d+) of (\d+) planted/.exec(body))) { plants = m[2]; missed = String(m[2] - m[1]); result = 'passed'; }
    else if ((m = /(?:accepted|agreed|confirmed) (\d+) of (\d+) planted/.exec(body))) { plants = m[2]; missed = m[1]; result = 'thrown out'; }
    else if (/Error: .*never gave a finished answer on a planted/.test(body)) result = 'failed (other)'; // unfinished, so neither caught nor let through
    else if (/did not dispute a planted/.test(body)) { plants = '1'; missed = '1'; result = 'thrown out'; }
    else if (/quota|HTTP 429|rate limit|spend alert|blocked API access/i.test(body)) result = 'no answer (quota)';
    else if (/✗|Error/.test(body)) result = 'failed (other)';
    else continue;
    // Tokens for the case study (tools/case-study.mjs): ai-factcheck prints one tokens line per folder, and the packet tools say how many items
    const tk = /tokens: \S+ requests (\d+) \(rate-limited \d+\), input (\d+), output (\d+), thinking (\d+)/.exec(body), it = /: (\d+) items to check/.exec(body);
    out.push({ run, date, topic, task, provider, model, plants, missed, result, items: it ? it[1] : '', requests: tk ? tk[1] : '', tokens_in: tk ? tk[2] : '', tokens_out: tk ? tk[3] : '', thinking: tk ? tk[4] : '' });
  }
  return out;
}
// Per task and model: runs, plants, misses, overall miss rate, last-7-days miss rate, and a flag
export function summary(lines, today = new Date().toISOString().slice(0, 10)) {
  const by = {}, week = new Date(Date.parse(today) - 7 * 864e5).toISOString().slice(0, 10);
  for (const l of lines) { if (!l.plants) continue; const k = `${l.task}|${l.model || l.provider}`; const b = by[k] ||= { task: l.task, model: l.model || l.provider, runs: 0, plants: 0, missed: 0, wp: 0, wm: 0 };
    b.runs++; b.plants += +l.plants; b.missed += +l.missed; if (l.date >= week) { b.wp += +l.plants; b.wm += +l.missed; } }
  return Object.values(by).map(b => { const rate = b.plants ? b.missed / b.plants : 0, wr = b.wp ? b.wm / b.wp : 0;
    const flag = b.runs >= 3 && rate > 0.25 ? 'lose seat for this task' : b.wp >= 5 && wr > Math.max(0.1, 2 * rate) ? 'drifting: recent misses up' : rate > 0.1 ? 'watch' : 'ok';
    return { ...b, rate, wr, flag }; }).sort((a, b) => a.task.localeCompare(b.task) || b.runs - a.runs);
}
export function render(lines) {
  const s = summary(lines), pct = (x) => Math.round(x * 100) + '%';
  return ['# Checker scorecard', '', `Planted faults shown to each checker model and how many it let through, from ${lines.length} checker runs in mess-app's fact-check Action. A run that lets one through is thrown out whole; this shows the trend. Made by \`node tools/scorecard.mjs\`.`, '',
    '| task | model | runs | planted | let through | miss rate | last 7 days | flag |', '|---|---|---|---|---|---|---|---|',
    ...s.map(b => `| ${b.task} | ${b.model} | ${b.runs} | ${b.plants} | ${b.missed} | ${pct(b.rate)} | ${b.wp ? pct(b.wr) + ' of ' + b.wp : '-'} | ${b.flag} |`), '',
    `Runs with no answer (quota or spend limits): ${lines.filter(l => /quota/.test(l.result)).length}. Runs that failed for another reason: ${lines.filter(l => /other/.test(l.result)).length}.`, ''].join('\n');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2), pages = Number(args.includes('--pages') ? args[args.indexOf('--pages') + 1] : 5);
  // --refresh reads again the runs (still within the 90 days GitHub keeps logs) whose lines were saved before tokens were logged
  const refresh = args.includes('--refresh'), all = existsSync(CSV) ? objs(readFileSync(CSV, 'utf8')) : [];
  const stale = new Set(refresh ? all.filter(l => l.task && !l.requests && l.result !== 'log gone').map(l => l.run) : []);
  const have = all.filter(l => !stale.has(l.run)), done = new Set(have.map(l => l.run)), lines = [...have];
  const gh = (p) => execFileSync('gh', ['api', p], { encoding: 'utf8', maxBuffer: 1 << 28 });
  let added = 0;
  for (let page = 1; page <= pages; page++) {
    const runs = JSON.parse(gh(`repos/${REPO}/actions/workflows/gemini-factcheck.yml/runs?per_page=100&page=${page}&status=completed`)).workflow_runs || []; if (!runs.length) break;
    for (const r of runs) { const id = String(r.id); if (done.has(id) || r.conclusion === 'cancelled') continue; done.add(id);
      try { const job = JSON.parse(gh(`repos/${REPO}/actions/runs/${id}/jobs`)).jobs[0]; if (!job) continue;
        const ls = parse(gh(`repos/${REPO}/actions/jobs/${job.id}/logs`), id, r.created_at.slice(0, 10)); lines.push(...(ls.length ? ls : [{ run: id, date: r.created_at.slice(0, 10), result: 'no checker lines' }])); added += ls.length; }
      catch { /* logs older than 90 days are gone: keep what was saved */ const old = all.filter(l => l.run === id); lines.push(...(old.length ? old : [{ run: id, date: r.created_at.slice(0, 10), result: 'log gone' }])); } }
  }
  for (const id of stale) if (!lines.some(l => l.run === id)) lines.push(...all.filter(l => l.run === id)); // not reached this time: keep it as it was
  lines.sort((a, b) => String(a.date).localeCompare(String(b.date)) || String(a.run).localeCompare(String(b.run)));
  writeFileSync(CSV, C.join(',') + '\n' + lines.map(l => C.map(c => cq(l[c])).join(',')).join('\n') + '\n');
  writeFileSync(MD, render(lines.filter(l => l.task)));
  console.log(`✓ ${added} checker runs added (${lines.length} lines); ${MD}`);
}
