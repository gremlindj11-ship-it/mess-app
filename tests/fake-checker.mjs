// Test stand-in for every checker API (tests/check-records.test.js). No network, except to the stand-in for the private repository.
// It answers each item: a planted one is rejected, any other passes. FAKE_STEPS is a JSON list, one step per request, that changes that:
//   { cut: true }          the answer is whole, but the provider says it stopped at the length limit
//   { cut400: true }       Groq's own way of saying so: HTTP 400
//   { stall: true }        half the body arrives, then nothing
//   { status: 429 }        an error whose text holds the marker (msg: what it says first)
//   { set: { "3": {...} } }  changes to the answer for one row or item id ("plant" for the planted ones)
// Every answer carries FAKE_MARK outside its notes, so a test can see whether raw answers reach a log or a file.
import { appendFileSync } from 'node:fs';
const real = globalThis.fetch, later = globalThis.setTimeout, E = process.env, steps = JSON.parse(E.FAKE_STEPS || '[]'), MARK = E.FAKE_MARK || 'marker';
globalThis.setTimeout = (f, ms, ...a) => later(f, ms >= 1000 && ms <= 100000 ? 2 : ms, ...a); // the waits between requests, not the time limit
const known = E.FAKE_REAL ? new Set(JSON.parse(E.FAKE_REAL)) : null; let n = 0;
const reply = (o, status = 200, headers = {}) => new Response(typeof o === 'string' ? o : JSON.stringify(o), { status, headers: { 'content-type': 'application/json', 'x-ratelimit-limit-tokens': '99999', ...headers } });
globalThis.fetch = async (url, init = {}) => {
  url = String(url); if (url.startsWith('http://127.0.0.1') && !url.startsWith('http://127.0.0.1:8080')) return real(url, init);
  if (/\/models(\?|$)/.test(url)) return E.FAKE_LIST ? reply(E.FAKE_LIST) : reply({ data: [{ id: 'qwen/qwen3.8-27b' }], models: [] });
  const body = JSON.parse(init.body), text = body.messages ? body.messages[0].content : body.contents[0].parts[0].text;
  if (!text.includes('\n\nItems:\n')) return reply({ model: 'solver', choices: [{ message: { content: '{"answer": "x", "pick": "A", "sure": "high", "also_defensible": "", "why": "w", "extra": "' + MARK + '"}' }, finish_reason: (steps[n++] || {}).cut ? 'length' : 'stop' }], usage: { prompt_tokens: 10, completion_tokens: 5 } }); // the blind solver
  const items = JSON.parse(text.slice(text.lastIndexOf('\n\nItems:\n') + 9)), step = steps[n++] || {};
  if (E.FAKE_LOG) appendFileSync(E.FAKE_LOG, JSON.stringify(items.map(x => x.row ?? x.id)) + '\n');
  const k = 'id' in items[0] ? 'id' : 'row', planted = (x) => k === 'row' ? x.row === -1 : !known.has(x.id);
  const PASS = { packet: /"accepted"/.test(text) ? ['accepted', 'rejected'] : ['agreed', 'failed'], row: ['confirmed', 'disputed'] }[k === 'id' ? 'packet' : 'row'];
  const names = [...new Set([...text.slice(0, text.lastIndexOf('\n\nItems:\n')).matchAll(/"(\w+)": "yes\|no/g)].map(m => m[1]))], checks = names.length ? names : /nothing_added/.test(text.slice(0, 3000)) ? ['strength', 'numbers', 'nothing_added', 'not_misleading'] : ['population', 'trigger', 'action', 'strength', 'numbers', 'alternatives', 'exceptions', 'safety'];
  const answers = items.map((x) => ({ [k]: x[k], ...Object.fromEntries(checks.map((c, i) => [c, planted(x) && i === checks.length - 1 ? 'no' : 'yes'])), verdict: PASS[planted(x) ? 1 : 0], notes: 'note for ' + x[k], extra: MARK, ...((step.set || {})[planted(x) ? 'plant' : x[k]] || {}) })), said = 'thinking ' + MARK;
  if (step.cut400) return reply({ error: { message: 'Failed to generate JSON: max completion tokens reached before generating a valid document ' + MARK, code: 'json_validate_failed' } }, 400);
  if (step.status) return reply((step.msg || 'quota text ') + MARK, step.status);
  const out = JSON.stringify(body.messages && !/anthropic/.test(url) ? { items: answers } : answers), cut = !!step.cut;
  const whole = /anthropic/.test(url) ? { model: 'claude-x', content: [{ type: 'thinking', thinking: said }, { type: 'text', text: out }], stop_reason: cut ? 'max_tokens' : 'end_turn', usage: { input_tokens: 100, output_tokens: 50 } }
    : body.messages ? { model: 'answered-model', choices: [{ message: { content: out, reasoning: said }, finish_reason: cut ? 'length' : 'stop' }], usage: { prompt_tokens: 100, completion_tokens: 50, ...(step.noThink ? {} : { completion_tokens_details: { reasoning_tokens: 30 } }) } }
      : { modelVersion: 'gemini-answered', candidates: [{ content: { parts: [{ text: out }] }, finishReason: cut ? 'MAX_TOKENS' : 'STOP' }], usageMetadata: { promptTokenCount: 100, candidatesTokenCount: 20, thoughtsTokenCount: 30 }, note: said };
  if (step.stall) return new Response(new ReadableStream({ start(c) { c.enqueue(new TextEncoder().encode(JSON.stringify(whole).slice(0, -40))); init.signal.addEventListener('abort', () => c.error(new Error('aborted'))); } }), { status: 200 });
  return reply(whole);
};
