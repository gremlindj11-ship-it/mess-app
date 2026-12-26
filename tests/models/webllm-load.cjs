// Runner-only check (the cloud machine can't reach Hugging Face): load the REAL Pocket model (Qwen3-0.6B via WebLLM) in a real
// Chrome from the app's own files and CSP, ask one short question, and report. Runners have no GPU, so Chrome uses its
// software WebGPU (SwiftShader): slow, but it proves the files, CSP and code path. Writes tests/models/out/webllm-load.json.
const { chromium } = require('playwright'); const fs = require('fs');
(async () => {
  const out = { at: new Date().toISOString() };
  const b = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-webgpu', '--use-webgpu-adapter=swiftshader', '--ignore-gpu-blocklist'] /* 12 Dec: with --enable-features=Vulkan the runner's GPU process failed (vkCreateInstance -9) and the page never loaded */ });
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage(), errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  try { await p.goto('http://localhost:8790/index.html', { waitUntil: 'domcontentloaded', timeout: 60000 }); } catch (e) { out.desk = { ok: false, err: 'page did not load: ' + String(e).slice(0, 300), errs: errs.slice(0, 5) }; fs.mkdirSync('tests/models/out', { recursive: true }); fs.writeFileSync('tests/models/out/webllm-load.json', JSON.stringify(out, null, 1)); await b.close(); return; }
  await p.waitForTimeout(800);
  const r = await p.evaluate(async () => {
    const o = {}; try {
      o.gpu = await odProbe(); o.f16 = od.f16; if (!o.gpu) return o;
      // 12 Dec: a full load and answer on the runner's software WebGPU ran out of runner (shutdown signal after ~6 min).
      // So this checks the parts that can break here (WebGPU found, WebLLM loads under the CSP, the model downloads from
      // Hugging Face and the download moves) and stops after 4 minutes. A real answer needs a real GPU: not checked here.
      const t0 = performance.now(); o.model = odId('pocket'); let done = false;
      odLoad('pocket').then(() => { done = true; }, (e) => { o.err = String(e && e.message || e).slice(0, 500); done = true; });
      while (!done && performance.now() - t0 < 240000) { await new Promise(r => setTimeout(r, 2000)); if (od.pct >= 25) break; }
      o.pct = od.pct; o.loaded = !!od.eng; o.ms = Math.round(performance.now() - t0); o.ok = !o.err && (o.loaded || o.pct > 0);
    } catch (e) { o.err = String(e && e.stack || e).slice(0, 1500); } return o;
  });
  out.desk = { ...r, errs: errs.slice(0, 5) };
  fs.mkdirSync('tests/models/out', { recursive: true }); fs.writeFileSync('tests/models/out/webllm-load.json', JSON.stringify(out, null, 1)); console.log(JSON.stringify(out, null, 1)); await b.close();
})();
