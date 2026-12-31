// Run every Mess test: node tests/run.mjs
//   --quiet       no line for a passing test, just the count; each failure gets its problem lines and the path of its full log
//   --only name   run only the tests whose file name contains "name" (for example --only story)
//   --release     what Cloudflare runs before every release (wrangler.jsonc): the tests that need no browser, without the slow ones about
//                 the checking tools and the public copy, which change nothing a student gets. A failure stops the release.
//   --jobs N      how many tests run at once (default 4, or MESS_JOBS; 1 = one at a time, as before)
// Needs Node and Playwright (npm i playwright, then npx playwright install chromium).
// Starts a small local server for app/, copies the test files somewhere temporary,
// runs each *.test.js and says plainly what passed and what didn't.
import { spawn } from 'node:child_process';
import { mkdtempSync, mkdirSync, cpSync, readdirSync, writeFileSync, readFileSync, statSync, existsSync } from 'node:fs';
import { tmpdir, cpus } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'node:net';

const here = dirname(fileURLToPath(import.meta.url)), app = join(here, '..', 'app');
// 24 Dec 2026: the port was picked at random and never checked. One day it landed on a preview server left open on an older
// copy of the app, so a whole run tested that copy instead. Both ports (this one, and +300 for the test-only copy) must be free.
const free = (n) => new Promise(ok => { const s = createServer(); s.once('error', () => ok(false)); s.listen(n, () => s.close(() => ok(true))); });
let port = 0; for (let i = 0, from = Math.floor(Math.random() * 90); i < 90 && !port; i++) { const n = 8800 + (from + i) % 90; if (await free(n) && await free(n + 300)) port = n; }
if (!port) { console.log('Error: no free port between 8800 and 8889. Close the servers left open there and run again.'); process.exit(1); }
process.env.MESS_RUN = String(process.pid); // serve.mjs stops by itself when the run that started it has gone
const url = `http://localhost:${port}`;
const NOAPP = !existsSync(join(app, 'index.html')); // the public copy has no app, so only the tool tests run there
const server = NOAPP ? { kill() {} } : spawn('node', [join(here, 'serve.mjs'), app, String(port)], { stdio: 'ignore' });
await new Promise(r => setTimeout(r, 900));
const work = mkdtempSync(join(tmpdir(), 'mess-tests-'));
if (existsSync(join(here, 'fixtures'))) cpSync(join(here, 'fixtures'), work, { recursive: true });

// What counts as a failure in a test's output (missing files are expected: the OSCEBlitz pack isn't in the repo).
// "ERRS [" with anything in it fails. A long list is printed by Node over several lines, starting with a bare
// "ERRS [", which the old pattern (ERRS [ ') let through as a pass.
const bad = (out) => out.split('\n').filter(l => !/ 404 /.test(l)).filter(l =>
  /XSS ran|ERRS \[(?!\])|Error:|TimeoutError|HORIZONTAL|console: |^(desk|phone): /.test(l) || /^(Today|Practice|Gaps|Topics|Placement|Links|Profile) (?!390)\d+/.test(l));

const args = process.argv.slice(2), QUIET = args.includes('--quiet'), only = args.includes('--only') ? args[args.indexOf('--only') + 1] : '';
// The public copy (mess-app) has no private/frozen/. Tests marked PRIVATE-ONLY on their first line need
// what that file holds, so they are skipped there and counted out loud, never passed quietly.
// Since 26 Nov 2026 the private repo's app has an empty frozen.js too, so the private repo is told apart by private/frozen/,
// which the export never copies.
const PUBLIC = NOAPP || !existsSync(join(here, '..', 'private', 'frozen')), skippedList = [];
// The tests marked PRIVATE-ONLY exercise stories, the topic chat and packs with the content they were written for. Since
// 26 Nov 2026 the app serves none of it (it is in private/frozen/), so those tests get a test-only copy of the app with
// private/frozen/ laid back over it, on its own port. Every other test sees the app exactly as it is served.
let fixtureUrl = url, fixtureServer = { kill() {} }, fixturePacks = '';
const FROZEN = join(here, '..', 'private', 'frozen');
if (!PUBLIC) {
  const fx = join(work, 'frozen-app'); cpSync(app, fx, { recursive: true });
  for (const f of ['assets/frozen.js', 'assets/evidence.js']) cpSync(join(FROZEN, 'app', f), join(fx, f));
  fixturePacks = join(FROZEN, 'packs'); fixtureUrl = `http://localhost:${port + 300}`; // 9100-9189: clear of serve.mjs (8800-8889) and site-visits (8900-8989)
  fixtureServer = spawn('node', [join(here, 'serve.mjs'), fx, String(port + 300)], { stdio: 'ignore' });
  await new Promise(r => setTimeout(r, 900));
}
// 15 Dec 2026: the tests run a few at a time (--jobs N, or MESS_JOBS; default 4, never more than the cores here). They
// share the two read-only servers; each runner has its own copy of the fixtures folder, so two tests never write the same
// file. A test that fails while others are running is run once more by itself at the end, because a busy machine can make
// a timing check miss: it counts as passed only if that second run passes, and it is named either way.
const jobsArg = args.includes('--jobs') ? Number(args[args.indexOf('--jobs') + 1]) : Number(process.env.MESS_JOBS);
const JOBS = Math.max(1, Math.min(Number.isFinite(jobsArg) && jobsArg > 0 ? Math.floor(jobsArg) : 4, cpus().length || 1));
const RELEASE = args.includes('--release'), LATER = ['export-clean', 'check-numbers', 'check-seconds', 'check-records', 'cloudflare-checker', 'seconds-filter', 'find-seconds', 'pipeline'];
if (RELEASE) process.env.MESS_RELEASE = '1'; // Cloudflare's copy has no origin/main to compare with (cache-version.test.js)
const forRelease = (f) => !LATER.includes(f.replace('.test.js', '')) && !/playwright|chromium/.test(readFileSync(join(here, f), 'utf8'));
const files = readdirSync(here).filter(f => f.endsWith('.test.js') && (!only || f.includes(only)) && (!RELEASE || forRelease(f))).sort();
const runOne = (f, dir, ms) => new Promise((res) => {
  const priv = readFileSync(join(here, f), 'utf8').startsWith('// PRIVATE-ONLY');
  const c = spawn('node', [join(here, f), dir], { env: { ...process.env, MESS_URL: priv ? fixtureUrl : url, ...(priv && fixturePacks ? { MESS_PACKS: fixturePacks } : {}) } });
  let out = '', over = false; c.stdout.on('data', d => { out += d; }); c.stderr.on('data', d => { out += d; });
  const t = setTimeout(() => { over = true; c.kill('SIGKILL'); }, ms);
  c.on('close', (code) => { clearTimeout(t); if (over) out += `\nError: the test did not finish in ${ms / 1000} s and was stopped`; const problems = bad(out); res({ f, out, problems, ok: code === 0 && !over && !problems.length }); });
  c.on('error', (e) => { clearTimeout(t); res({ f, out: out + '\nError: ' + e.message, problems: ['Error: ' + e.message], ok: false }); });
});
if (RELEASE && files.length < 50) { console.log('Error: only ' + files.length + ' release tests found; expected 50 or more.'); process.exit(1); }
let failed = 0, passed = 0; const again = [], second = [];
const report = (r, dir) => { failed++; const log = join(dir, r.f.replace(/\.js$/, '.log')); writeFileSync(log, r.out);
  const lines = r.problems.length ? r.problems : r.out.split('\n').slice(-6); console.log(`✗ ${r.f}\n  ${lines.slice(0, QUIET ? 15 : lines.length).join('\n  ')}${QUIET ? `\n  full output: ${log}` : ''}`); };
const queue = files.filter(f => { if (PUBLIC && readFileSync(join(here, f), 'utf8').startsWith('// PRIVATE-ONLY')) { skippedList.push(f); return false; } return true; });
const dirs = Array.from({ length: Math.min(JOBS, Math.max(1, queue.length)) }, (_, i) => { if (!i) return work; const d = join(work, 'runner-' + (i + 1)); if (existsSync(join(here, 'fixtures'))) cpSync(join(here, 'fixtures'), d, { recursive: true }); else mkdirSync(d, { recursive: true }); return d; });
await Promise.all(dirs.map(async (dir) => { for (;;) { const f = queue.shift(); if (!f) return; const r = await runOne(f, dir, dirs.length > 1 ? 600000 : 420000);
  if (r.ok) { passed++; if (!QUIET) console.log(`✓ ${f}`); } else if (dirs.length > 1) again.push(r); else report(r, dir); } }));
for (const r0 of again.sort((a, b) => a.f.localeCompare(b.f))) { const r = await runOne(r0.f, work, 420000);
  if (r.ok) { passed++; second.push(r.f); if (!QUIET) console.log(`✓ ${r.f} (on a second run, by itself)`); } else report(r, work); }
server.kill(); fixtureServer.kill();
if (skippedList.length) console.log(`\n${skippedList.length} not run here (they need content only the private repo has): ${skippedList.join(', ')}`);
if (second.length) console.log(`\n${second.length} failed while other tests were running and passed when run alone: ${second.join(', ')}`);
console.log(failed ? `\n${passed} passed, ${failed} failed. Screenshots, files and logs are in ${work}` : `\nAll ${passed} passed.`);
process.exit(failed ? 1 : 0);
