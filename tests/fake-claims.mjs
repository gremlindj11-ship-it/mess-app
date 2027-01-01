// Test stand-in for Gemini reading claims (tests/claim-plant.test.js): rejects the planted row (row -1) and confirms the rest, or confirms
// everything with FAKE_YES. Each request prints how many items it held and how many were planted. No network.
const K = ['population', 'trigger', 'action', 'strength', 'numbers', 'alternatives', 'exceptions', 'safety'];
globalThis.fetch = async (url, opt = {}) => {
  const sent = JSON.parse(opt.body).contents[0].parts[0].text, items = JSON.parse(sent.slice(sent.lastIndexOf('\n\nItems:\n') + 9));
  console.error(`SENT ${items.length} PLANTED ${items.filter(x => x.row === -1).length}`);
  const answer = items.map(x => { const yes = x.row !== -1 || !!process.env.FAKE_YES; return { row: x.row, verdict: yes ? 'confirmed' : 'disputed', ...Object.fromEntries(K.map(k => [k, yes || k !== 'action' ? 'yes' : 'no'])), notes: `Row ${x.row} read.` }; });
  return new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: JSON.stringify(answer) }] } }], usageMetadata: { promptTokenCount: 10, candidatesTokenCount: 2 } }), { status: 200 });
};
const st = globalThis.setTimeout; globalThis.setTimeout = (f, ms, ...a) => st(f, ms >= 1000 ? 20 : ms, ...a); // the waits between batches are cut short
