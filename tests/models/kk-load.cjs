// Runner-only check (the cloud machine can't reach Hugging Face): load the REAL natural voice (Kokoro via kokoro-js) in a real
// Chrome from the app's own files and CSP, make one sentence, and report. Writes tests/models/out/kk-load.json.
const { chromium } = require('playwright'); const fs = require('fs');
(async () => {
  const b = await chromium.launch({ channel: 'chrome' }), out = { at: new Date().toISOString() };
  for (const [tag, opts] of [['phone', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }], ['desk', { viewport: { width: 1280, height: 800 } }]]) {
    const p = await (await b.newContext(opts)).newPage(), errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    await p.goto('http://localhost:8790/index.html'); await p.waitForTimeout(800);
    const r = await p.evaluate(async () => { const t0 = performance.now(); try { const tts = await kkLoad(); const t1 = performance.now(); const a = await tts.generate('Revision is usually a mess. This one is free.', { voice: 'bf_emma', speed: 1 }); return { ok: true, loadMs: Math.round(t1 - t0), genMs: Math.round(performance.now() - t1), seconds: +(a.audio.length / a.sampling_rate).toFixed(2), rate: a.sampling_rate, peak: Math.max(...Array.from(a.audio.slice(0, 48000)).map(Math.abs)) }; } catch (e) { return { ok: false, err: String(e && e.stack || e).slice(0, 1500) }; } });
    out[tag] = { ...r, errs: errs.slice(0, 5) };
  }
  fs.mkdirSync('tests/models/out', { recursive: true }); fs.writeFileSync('tests/models/out/kk-load.json', JSON.stringify(out, null, 1)); console.log(JSON.stringify(out, null, 1)); await b.close();
})();
