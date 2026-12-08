// Test stand-in for Groq in a story read (8 Dec 2026): it lists Qwen, reports paid limits, confirms every real summary and
import { appendFileSync } from 'node:fs';
// disputes only the planted one (row -1), so a read with a plant is saved. No network.
globalThis.fetch = async (url, opt = {}) => {
  const u = String(url);
  if (/\/models$/.test(u)) return new Response(JSON.stringify({ data: [{ id: 'qwen/qwen3.8-27b' }] }), { status: 200 });
  const sent = JSON.parse(opt.body).messages[0].content, items = JSON.parse(sent.slice(sent.lastIndexOf('\n\nItems:\n') + 9));
  if (process.env.FAKE_PLANTS) appendFileSync(process.env.FAKE_PLANTS, JSON.stringify(items.filter(x => x.row === -1)) + '\n');
  const yes = { strength: 'yes', numbers: 'yes', nothing_added: 'yes', not_misleading: 'yes' };
  const answer = items.map(x => x.row === -1 ? { row: -1, verdict: 'disputed', ...yes, nothing_added: 'no', notes: 'not supported' } : { row: x.row, verdict: 'confirmed', ...yes, notes: '' });
  return new Response(JSON.stringify({ choices: [{ message: { content: JSON.stringify({ items: answer }) } }], usage: { prompt_tokens: 10, completion_tokens: 2 } }), { status: 200, headers: { 'x-ratelimit-limit-tokens': '250000' } });
};
const st = globalThis.setTimeout; globalThis.setTimeout = (f, ms, ...a) => st(f, ms >= 1000 ? 5 : ms, ...a);
