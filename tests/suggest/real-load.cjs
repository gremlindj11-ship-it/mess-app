// Runner-only check (the cloud machine can't reach Hugging Face): load the REAL suggester in a real Chrome from the app's own
// files, with the app's CSP, and rank one text. Writes tests/suggest/out/real-load.json.
const { chromium } = require('playwright'); const fs = require('fs');
(async () => {
  const b = await chromium.launch({ channel: 'chrome' }), out = { at: new Date().toISOString() };
  for (const [tag, opts] of [['phone', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }], ['desk', { viewport: { width: 1280, height: 800 } }]]) {
    const p = await (await b.newContext(opts)).newPage(), errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    await p.goto('http://localhost:8790/index.html'); await p.waitForTimeout(800);
    const t0 = Date.now();
    const r = await p.evaluate(async () => { try { return { ok: true, top: await sgRank('Wheeze, cough and breathlessness in a lifelong smoker; spirometry shows obstruction that does not reverse', 3) }; } catch (e) { return { ok: false, err: String(e && e.stack || e) }; } });
    out[tag] = { ...r, ms: Date.now() - t0, errs: errs.slice(0, 5) };
  }
  fs.mkdirSync('tests/suggest/out', { recursive: true }); fs.writeFileSync('tests/suggest/out/real-load.json', JSON.stringify(out, null, 1)); console.log(JSON.stringify(out, null, 1)); await b.close();
})();
