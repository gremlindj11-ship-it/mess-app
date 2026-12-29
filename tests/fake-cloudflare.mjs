// Test stand-in for Cloudflare Workers AI's OpenAI-compatible API. It checks the address, the token and the body shape, then
// agrees with every item it was sent and reports 1,000 output tokens a request (about 205 neurons). No network.
globalThis.fetch = async (url, opt = {}) => {
  const u = String(url), body = JSON.parse(opt.body || '{}');
  if (!u.startsWith('https://api.cloudflare.com/client/v4/accounts/acct-test/ai/v1/chat/completions')) throw new Error('fake-cloudflare: wrong address ' + u);
  if (opt.headers?.authorization !== 'Bearer token-test') throw new Error('fake-cloudflare: wrong token');
  if (!['@cf/meta/llama-3.3-70b-instruct-fp8-fast', '@cf/qwen/qwen3.8-27b'].includes(body.model)) throw new Error('fake-cloudflare: wrong model ' + body.model);
  if (body.response_format) throw new Error('fake-cloudflare: response_format sent');
  const sent = body.messages[0].content, items = JSON.parse(sent.slice(sent.lastIndexOf('\n\nItems:\n') + 9));
  const answer = { items: items.map(x => ({ id: x.id, verdict: 'agreed', notes: '' })) };
  return new Response(JSON.stringify({ choices: [{ message: { content: JSON.stringify(answer) } }], usage: { prompt_tokens: 1000, completion_tokens: 1000 } }), { status: 200 });
};
