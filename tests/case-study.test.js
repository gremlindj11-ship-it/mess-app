// tools/case-study.mjs: per-family verdicts, agreement on the same item as it stands, disputes with reasons, tokens per item,
// and tokens read from a run's log by tools/scorecard.mjs. No network.
const { join } = require('node:path');
const { mkdtempSync, mkdirSync, writeFileSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
(async () => {
  const CS = await import('file://' + join(process.cwd(), 'tools', 'case-study.mjs')), S = await import('file://' + join(process.cwd(), 'tools', 'scorecard.mjs'));
  const base = mkdtempSync(join(tmpdir(), 'mess-cs-')), t = join(base, 'gout'); mkdirSync(t);
  try {
    writeFileSync(join(t, 'qcheck.qwen.csv'), 'id,stamp,verdict,notes\nq1,aaa,agreed,ok\nq2,bbb,failed,Two options are right.\nq3,old,agreed,ok\n');
    writeFileSync(join(t, 'qcheck.gemini.csv'), 'id,stamp,verdict,notes\nq1,aaa,agreed,ok\nq2,bbb,agreed,ok\nq3,new,agreed,ok\n');
    writeFileSync(join(t, 'numbers-review.filter.csv'), 'row,figure,where,verdict,stamp,notes\n2,5%,x,rejected,s,script\n');
    const lines = [{ run: '9', task: 'questions', model: '@cf/moonshotai/kimi-k2.5', plants: '4', missed: '1', items: '10', tokens_in: '900', tokens_out: '100', thinking: '0' }];
    const s = CS.study(CS.collect(base), lines), row = (k, f) => s.famRows.find(b => b.kind === k && b.family === f);
    if (row('questions', 'qwen')?.disputed !== 1 || row('questions', 'gemini')?.agreed !== 3) throw new Error('per-family counts: ' + JSON.stringify(s.famRows));
    const k = row('questions', 'kimi'); if (!k || k.caught !== 3 || k.planted !== 4 || k.tokens_per_item !== 100) throw new Error('planted or tokens per item: ' + JSON.stringify(k));
    if (s.famRows.some(b => b.family === 'filter')) throw new Error('the NLI pre-filter was counted as a checker');
    const p = s.pairRows.find(x => x.a === 'gemini' && x.b === 'qwen'); if (!p || p.both !== 2 || p.same !== 1 || p.a_only_yes !== 1) throw new Error('agreement must only pair reads of the same stamp: ' + JSON.stringify(s.pairRows));
    if (s.disputes.length !== 1 || s.disputes[0].reason !== 'Two options are right.' || s.disputes[0].family !== 'qwen') throw new Error('disputes: ' + JSON.stringify(s.disputes));
    if (CS.family('meta-llama/llama-4-scout') !== 'llama' || CS.family('glm-4.7-flash') !== 'glm' || CS.family('gemini-2') !== 'gemini') throw new Error('families');
    const log = 'PROVIDER: nvidia\n##[group]content/open/gout questions\n✓ /tmp/p.json: 20 items to check (16 questions and 4 planted wrong ones, not marked)\nChecking with nemotron:\nError x\ntokens: nvidia requests 3 (rate-limited 0), input 1200, output 300, thinking 50; models m\n##[endgroup]\n';
    const l = S.parse(log, '1', '2026-12-15')[0]; if (!l || l.items !== '20' || l.requests !== '3' || l.tokens_in !== '1200' || l.thinking !== '50' || l.model !== 'nemotron') throw new Error('scorecard tokens: ' + JSON.stringify(l));
    console.log('Case study works: families, same-stamp agreement, disputes with reasons, tokens per item');
  } finally { rmSync(base, { recursive: true, force: true }); }
})().catch(e => { console.error(e.message); process.exit(1); });
