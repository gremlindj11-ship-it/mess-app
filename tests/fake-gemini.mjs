// Test stand-in for the Gemini API: answers every request with an empty list and a fixed usage report. No network.
globalThis.fetch = async () => new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: '[]' }] } }], usageMetadata: { promptTokenCount: 1000, candidatesTokenCount: 20, thoughtsTokenCount: 300 } }), { status: 200, headers: { 'content-type': 'application/json' } });
