// tools/scorecard.mjs: planted-fault results read from a run's log, and the per-model flags.
const { join } = require('node:path');
(async () => {
  const S = await import('file://' + join(process.cwd(), 'tools', 'scorecard.mjs'));
  const log = `x  PROVIDER: groq\n##[group]content/open/gout story\nChecking 30 rows of content/open/gout with qwen/qwen3.8-27b\n✓ content/open/gout/storycheck.qwen.csv: 28 confirmed (model qwen/qwen3.8-27b; caught 3 of 3 planted wrong summaries)\n##[endgroup]\n##[group]content/open/hernia cards\nChecking 12 card items of content/open/hernia with qwen/qwen3.8-27b\n✗ qwen agreed 1 of 4 planted wrong cards, so this check can't be trusted.\n##[endgroup]\n##[group]content/open/ibd story\ngroq said HTTP 400: Organization has blocked API access\n##[endgroup]\n`;
  const ls = S.parse(log, '1', '2026-12-11');
  const want = [['gout', 'story', '3', '0', 'passed'], ['hernia', 'cards', '4', '1', 'thrown out'], ['ibd', 'story', '', '', 'no answer (quota)']];
  if (JSON.stringify(ls.map(l => [l.topic, l.task, l.plants, l.missed, l.result])) !== JSON.stringify(want) || ls.some(l => l.provider !== 'groq') || ls[0].model !== 'qwen/qwen3.8-27b') throw new Error('parse: ' + JSON.stringify(ls));
  const many = Array.from({ length: 4 }, (_, i) => ({ task: 'questions', model: 'm', plants: '4', missed: '2', date: '2026-12-11' }));
  if (S.summary(many, '2026-12-11')[0].flag !== 'lose seat for this task') throw new Error('a checker missing half its plants was not flagged');
  if (S.summary([{ task: 'story', model: 'g', plants: '20', missed: '0', date: '2026-12-11' }], '2026-12-11')[0].flag !== 'ok') throw new Error('a clean checker was flagged');
  console.log('Scorecard works: planted-fault results read from logs, flags set');
})().catch(e => { console.error(e.message); process.exit(1); });
