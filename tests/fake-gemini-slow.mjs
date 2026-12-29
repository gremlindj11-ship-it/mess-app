// Test stand-in for the Gemini API: the first request never answers (until its signal aborts it), the second is a 429 whose
// text names the limit, the third stalls after its headers, then every request answers each item it was sent. No network.
let n = 0;
globalThis.fetch = async (url, opt = {}) => {
  if (/\/models\?/.test(String(url))) return new Response(JSON.stringify({ models: [] }), { status: 200 });
  n++;
  // FAKE_STALL_STATUS: every request sends that error status, then its text stalls (until the signal aborts it)
  if (process.env.FAKE_STALL_STATUS) return new Response(new ReadableStream({ start(c) { opt.signal?.addEventListener('abort', () => c.error(opt.signal.reason)); } }), { status: Number(process.env.FAKE_STALL_STATUS) });
  if (n === 1 || process.env.FAKE_ALWAYS_HANG) return new Promise((_, no) => opt.signal?.addEventListener('abort', () => no(opt.signal.reason)));
  if (n === 2) return new Response(JSON.stringify({ error: { code: 429, message: 'x'.repeat(400) + ' quotaMetric: generativelanguage.googleapis.com/generate_content_free_tier_requests, quotaId: GenerateRequestsPerDayPerProjectPerModel-FreeTier' } }), { status: 429 });
  // the third sends its headers, then its body stalls (until the signal aborts it)
  if (n === 3) return new Response(new ReadableStream({ start(c) { opt.signal?.addEventListener('abort', () => c.error(opt.signal.reason)); } }), { status: 200 });
  // answer every item it was sent, so the run can finish: the item ids, each marked agreed
  const sent = JSON.parse(opt.body).contents[0].parts[0].text, items = JSON.parse(sent.slice(sent.lastIndexOf('\n\nItems:\n') + 9));
  const answer = items.map(x => ({ id: x.id, verdict: 'agreed', notes: '' }));
  return new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: JSON.stringify(answer) }] } }], usageMetadata: { promptTokenCount: 1000, candidatesTokenCount: 20, thoughtsTokenCount: 300 } }), { status: 200 });
};
// the 429 wait (25 s) is cut short so the test runs quickly
const st = globalThis.setTimeout; globalThis.setTimeout = (f, ms, ...a) => st(f, ms >= 20000 ? 50 : ms, ...a);
