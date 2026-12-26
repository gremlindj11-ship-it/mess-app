// Test stand-in for Groq in a story read (8 Dec 2026): it lists Qwen, reports paid limits, confirms every real summary and
import { appendFileSync } from 'node:fs';
// disputes only the planted one (row -1), so a read with a plant is saved. No network.
globalThis.fetch = async (url, opt = {}) => {
  const u = String(url);
  if (/\/models$/.test(u)) return new Response(JSON.stringify({ data: [...(process.env.FAKE_HANDOVER ? [{ id: 'llama-3.3-70b-versatile' }] : []), { id: 'qwen/qwen3.8-27b' }] }), { status: 200 });
  // FAKE_HANDOVER: Llama is listed first, answers one batch, then only gives broken JSON, so the run hands over to Qwen partway
  if (process.env.FAKE_HANDOVER && /llama/.test(JSON.parse(opt.body).model) && (globalThis.llamaOk = (globalThis.llamaOk || 0) + 1) > 1) return new Response(JSON.stringify({ error: { code: 'json_validate_failed' } }), { status: 400 });
  const sent = JSON.parse(opt.body).messages[0].content, items = JSON.parse(sent.slice(sent.lastIndexOf('\n\nItems:\n') + 9));
  // FAKE_QUOTA_AFTER: the free limit runs out after this many good answers
  if (process.env.FAKE_QUOTA_AFTER && (globalThis.asked = (globalThis.asked || 0) + 1) > Number(process.env.FAKE_QUOTA_AFTER)) return new Response(JSON.stringify({ error: { message: 'Rate limit reached: requests per day' } }), { status: 429 });
  // FAKE_SPLIT: a request with three or more real summaries gets an unusable answer, so the reader splits it
  if (process.env.FAKE_SPLIT && items.filter(x => x.row !== -1).length >= 3) return new Response(JSON.stringify({ choices: [{ message: { content: 'not json' } }], usage: { prompt_tokens: 1, completion_tokens: 1 } }), { status: 200, headers: { 'x-ratelimit-limit-tokens': '250000' } });
  if (process.env.FAKE_PLANTS) appendFileSync(process.env.FAKE_PLANTS, JSON.stringify(items.filter(x => x.row === -1)) + '\n');
  const yes = { strength: 'yes', numbers: 'yes', nothing_added: 'yes', not_misleading: 'yes' };
  // FAKE_SPLIT_DROP: the first request after a split answers its real summaries but leaves out the planted one
  const drop = process.env.FAKE_SPLIT_DROP && !(globalThis.dropped) && items.filter(x => x.row !== -1).length < 3 && (globalThis.dropped = true);
  const answer = items.filter(x => !(drop && x.row === -1)).map(x => x.row === -1 ? { row: -1, verdict: process.env.FAKE_CANARY_VERDICT || 'disputed', ...yes, nothing_added: 'no', notes: 'not supported' } : { row: x.row, verdict: 'confirmed', ...yes, notes: '' });
  return new Response(JSON.stringify({ choices: [{ message: { content: JSON.stringify({ items: answer }) } }], usage: { prompt_tokens: 10, completion_tokens: 2 } }), { status: 200, headers: { 'x-ratelimit-limit-tokens': '250000' } });
};
const st = globalThis.setTimeout; globalThis.setTimeout = (f, ms, ...a) => st(f, ms >= 1000 ? 5 : ms, ...a);
