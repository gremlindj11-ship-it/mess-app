// Test stand-in for an Azure deployment (8 Dec 2026): it answers only at AZURE_AI_ENDPOINT's chat URL with the api-key header,
// wraps its JSON in a sentence (as some hosted models do), confirms real summaries and disputes the planted one (row -1). No network.
import { appendFileSync } from 'node:fs';
globalThis.fetch = async (url, opt = {}) => {
  const u = String(url), h = opt.headers || {};
  appendFileSync(process.env.FAKE_LOG, JSON.stringify({ url: u, key: h['api-key'] || '', model: JSON.parse(opt.body || '{}').model || '' }) + '\n');
  if (!/\/chat\/completions\?api-version=/.test(u) || h['api-key'] !== 'test') return new Response('{"error":"wrong url or key"}', { status: 401 });
  const sent = JSON.parse(opt.body).messages[0].content, items = JSON.parse(sent.slice(sent.lastIndexOf('\n\nItems:\n') + 9));
  const yes = { strength: 'yes', numbers: 'yes', nothing_added: 'yes', not_misleading: 'yes' };
  const answer = items.map(x => x.row === -1 ? { row: -1, verdict: 'disputed', ...yes, nothing_added: 'no', notes: 'not supported' } : { row: x.row, verdict: 'confirmed', ...yes, notes: '' });
  return new Response(JSON.stringify({ choices: [{ message: { content: 'Here is my answer:\n' + JSON.stringify({ items: answer }) } }], usage: { prompt_tokens: 10, completion_tokens: 2 } }), { status: 200 });
};
const st = globalThis.setTimeout; globalThis.setTimeout = (f, ms, ...a) => st(f, ms >= 1000 ? 5 : ms, ...a);
