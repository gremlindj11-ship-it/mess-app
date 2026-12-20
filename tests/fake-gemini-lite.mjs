// Test stand-in for the Gemini API (Flash-Lite handover): the model list has Pro, Flash and Flash-Lite; Pro and Flash answer
// with a used-up daily quota (429, PerDay), a model named *gone* is not found (404), Flash-Lite answers every item it was sent. Each request prints the model it asked. No network.
globalThis.fetch = async (url, opt = {}) => {
  const u = String(url);
  if (/\/models\?/.test(u)) return new Response(JSON.stringify({ models: ['gemini-3.8-pro', 'gemini-3.8-flash', 'gemini-3.5-flash-lite', 'gemini-2.0-flash-lite-preview', 'gemini-3.8-flash-image'].map(n => ({ name: 'models/' + n, supportedGenerationMethods: ['generateContent'] })) }), { status: 200 });
  const model = (u.match(/models\/([^:]+):/) || [])[1]; console.error('ASKED ' + model);
  if (/gone/.test(model) || model === process.env.FAKE_GONE) return new Response(JSON.stringify({ error: { code: 404, message: 'models/' + model + ' is not found' } }), { status: 404 });
  if (!/flash-lite/.test(model)) return new Response(JSON.stringify({ error: { code: 429, message: 'Quota exceeded, quotaId: GenerateRequestsPerDayPerProjectPerModel-FreeTier' } }), { status: 429 });
  const sent = JSON.parse(opt.body).contents[0].parts[0].text, items = JSON.parse(sent.slice(sent.lastIndexOf('\n\nItems:\n') + 9));
  const answer = items.map(x => ({ id: x.id, verdict: 'agreed', notes: '' }));
  return new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: JSON.stringify(answer) }] } }], usageMetadata: { promptTokenCount: 10, candidatesTokenCount: 2 } }), { status: 200 });
};
const st = globalThis.setTimeout; globalThis.setTimeout = (f, ms, ...a) => st(f, ms >= 1000 ? 20 : ms, ...a); // the waits between batches and after a 429 are cut short so the test runs quickly
