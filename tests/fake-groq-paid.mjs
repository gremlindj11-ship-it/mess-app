// Test stand-in for the Groq API (paid limits, 8 Dec 2026): it lists Qwen, agrees every item it is sent, and reports the
// tokens-a-minute limit given in FAKE_TPM (none when unset, like an answer without the header). With FAKE_JSON400 its first answer is Groq's broken-JSON 400 (every answer, with FAKE_JSON400=always). The minute-long waits are logged; no wait is waited out (the 3-minute answer timer is left unlogged). No network.
globalThis.fetch = async (url, opt = {}) => {
  const u = String(url);
  if (/\/models$/.test(u)) return new Response(JSON.stringify({ data: [{ id: 'qwen/qwen3.8-27b' }] }), { status: 200 });
  if (process.env.FAKE_JSON400 && (process.env.FAKE_JSON400 === 'always' || !globalThis.broke)) { globalThis.tries400 = (globalThis.tries400 || 0) + 1; console.error('JSON400 ' + globalThis.tries400); globalThis.broke = true; return new Response(JSON.stringify({ error: { message: 'Failed to generate JSON.', code: 'json_validate_failed' } }), { status: 400 }); }
  const sent = JSON.parse(opt.body).messages[0].content, items = JSON.parse(sent.slice(sent.lastIndexOf('\n\nItems:\n') + 9));
  const headers = process.env.FAKE_TPM ? { 'x-ratelimit-limit-tokens': process.env.FAKE_TPM } : {};
  return new Response(JSON.stringify({ choices: [{ message: { content: JSON.stringify({ items: items.map(x => ({ id: x.id, verdict: 'agreed', notes: '' })) }) } }], usage: { prompt_tokens: 10, completion_tokens: 2 } }), { status: 200, headers });
};
const st = globalThis.setTimeout; globalThis.setTimeout = (f, ms, ...a) => { if (ms >= 60000 && ms < 120000) console.error('PAUSED ' + ms); return st(f, ms >= 1000 ? 5 : ms, ...a); };
