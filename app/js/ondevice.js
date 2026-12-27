// Mess · ondevice.js · AI on this device (12 Dec 2026; Sofia said yes 9 Dec and 12 Dec, decisions 1-2 in
// knowledge/claude/open-models-teardown.md §2 and §6). An open model (Qwen3, Apache-2.0) runs in the browser with WebLLM
// (Apache-2.0, self-hosted in assets/webllm/), after a one-time download from Hugging Face. It answers only the page jobs
// (the Explain / Why / Where people go wrong / Give me a case buttons on a topic); open questions stay with built-in AI.
// Same rules as every AI answer: the "AI answer · not checked" label, Mess's exact-quote check (grounding.js), and an
// 18+ / no-patient-details tick. Each device has its own download and its own pick (a phone and a laptop differ):
// localStorage 'mess-od' holds the model on THIS device; db.odOn (synced with backups) only says "use it where it's there".
// The chooser in You > AI is pixel art: Pocket (Qwen3 0.6B, ~350 MB) and Desk (Qwen3 1.7B, ~1 GB); the right one for
// this device is marked. Needs WebGPU (Safari has it from iOS 26).
const OD_MODELS = { pocket: { name: 'Pocket', size: '350 MB', id16: 'Qwen3-0.6B-q4f16_1-MLC', id32: 'Qwen3-0.6B-q4f32_1-MLC', what: 'Quick and light. Best on phones.' }, desk: { name: 'Desk', size: '1 GB', id16: 'Qwen3-1.7B-q4f16_1-MLC', id32: 'Qwen3-1.7B-q4f32_1-MLC', what: 'Better answers. Best on laptops and newer phones.' } };
const OD_JOBS = ['simple', 'why', 'wrong', 'case'];
let od = { gpu: undefined, f16: false, eng: null, p: null, pct: 0, err: '', busy: '' };
const odLs = (v) => { try { if (v === undefined) return localStorage.getItem('mess-od') || ''; if (v) localStorage.setItem('mess-od', v); else localStorage.removeItem('mess-od'); } catch (e) { } return v || ''; };
const odHere = () => OD_MODELS[odLs()] ? odLs() : '';
const odBest = () => { const small = Math.min(screen.width || 9999, screen.height || 9999) < 600 && matchMedia('(pointer:coarse)').matches; const mem = navigator.deviceMemory; return small || (mem && mem <= 4) ? 'pocket' : 'desk'; };
const odBase = () => { const s = document.querySelector('script[src*="js/ondevice.js"]'); return s ? s.src.replace(/js\/ondevice\.js.*$/, '') : new URL('./', location.href).href; };
async function odProbe() { if (od.gpu !== undefined) return od.gpu; try { const a = navigator.gpu && await navigator.gpu.requestAdapter(); od.gpu = !!a; od.f16 = !!(a && a.features && a.features.has('shader-f16')); } catch (e) { od.gpu = false; } return od.gpu; }
const odId = (k) => (od.f16 ? OD_MODELS[k].id16 : OD_MODELS[k].id32);
// Ready to answer here: switched on, downloaded on this device, ticked, and WebGPU works.
const odReady = () => !!db.odOn && !!odHere() && !!db.odOk && od.gpu !== false;
const odUses = (intent) => OD_JOBS.includes(intent) && odReady();
function odLoad(k) {
  if (od.p && od.k === k) return od.p; od.k = k; od.pct = 0; od.err = '';
  od.p = (async () => {
    await odProbe(); if (!od.gpu) throw new Error('nogpu');
    const W = window.MESS_WEBLLM || await import(odBase() + 'assets/webllm/web-llm.js');
    const eng = await W.CreateMLCEngine(odId(k), { initProgressCallback: (r) => { const p = Math.round((r.progress || 0) * 100); if (p !== od.pct) { od.pct = p; odPaint(); } } });
    od.eng = eng; odLs(k); return eng;
  })().catch((e) => { od.p = null; od.err = e && e.message === 'nogpu' ? 'nogpu' : 'fail'; throw e; });
  return od.p;
}
// The answer, as plain text in the same shape the other AIs return (parseAsk reads it).
async function odAsk(system, user) {
  const eng = await odLoad(odHere());
  const r = await eng.chat.completions.create({ messages: [{ role: 'system', content: system }, { role: 'user', content: user }], max_tokens: 900, temperature: 0.3, extra_body: { enable_thinking: false } });
  return String((((r.choices || [])[0] || {}).message || {}).content || '').replace(/<think>[\s\S]*?<\/think>/g, '').trim();
}
const odName = () => 'On this device (' + (OD_MODELS[odHere()] || {}).name + ')';
async function odForget() { const k = odHere(); od.p = null; od.eng = null; odLs(''); try { const W = window.MESS_WEBLLM || await import(odBase() + 'assets/webllm/web-llm.js'); for (const kk of Object.keys(OD_MODELS)) for (const id of [OD_MODELS[kk].id16, OD_MODELS[kk].id32]) await W.deleteModelAllInfoInCache(id).catch(() => { }); } catch (e) { } return k; }
// ---------- the pixel-art chooser (Me > AI)
const OD_PX = {
  pocket: '<rect x="11" y="3" width="10" height="18" fill="var(--text)"/><rect x="12" y="5" width="8" height="13" fill="var(--bg)"/><rect x="15" y="19" width="2" height="1" fill="var(--surface)"/><rect x="14" y="8" width="4" height="4" fill="var(--acc)"/><rect x="13" y="9" width="1" height="2" fill="var(--acc)"/><rect x="18" y="9" width="1" height="2" fill="var(--acc)"/><rect x="15" y="13" width="2" height="1" fill="var(--acc)"/><rect x="14" y="15" width="4" height="1" fill="var(--muted)"/>',
  desk: '<rect x="5" y="5" width="22" height="13" fill="var(--text)"/><rect x="6" y="6" width="20" height="11" fill="var(--bg)"/><rect x="3" y="18" width="26" height="2" fill="var(--text)"/><rect x="13" y="18" width="6" height="1" fill="var(--muted)"/><rect x="13" y="8" width="6" height="5" fill="var(--acc)"/><rect x="12" y="9" width="1" height="3" fill="var(--acc)"/><rect x="19" y="9" width="1" height="3" fill="var(--acc)"/><rect x="15" y="13" width="2" height="2" fill="var(--acc)"/><rect x="9" y="15" width="14" height="1" fill="var(--muted)"/>'
};
const odPx = (k) => `<svg class="odpx" viewBox="0 0 32 24" width="96" height="72" shape-rendering="crispEdges" aria-hidden="true">${OD_PX[k]}</svg>`;
const odBar = (pct) => `<span class="odbar" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="Downloading">${Array.from({ length: 20 }, (_, i) => `<i class="${i < Math.round(pct / 5) ? 'on' : ''}"></i>`).join('')}</span>`;
function odRow() {
  if (od.gpu === undefined) odProbe().then(() => odPaint());
  const here = odHere(), best = odBest(), loading = !!(od.p && !od.eng && !od.err && od.k);
  if (od.gpu === false && !here) return `<div class="odsec" id="odsec"><h3>AI on this device</h3><p class="s m">This browser can't run AI on the device (it needs WebGPU). Mess's free AI still works.</p></div>`;
  const tile = (k) => { const m = OD_MODELS[k], on = here === k, rec = best === k; return `<button class="odtile${on ? ' on' : ''}${rec ? ' rec' : ''}" data-a="odpick" data-v="${k}" aria-pressed="${on}" ${!db.odOk || loading ? 'disabled' : ''}>${odPx(k)}<b>${m.name}</b><small>${m.what}</small><span class="odsize">${on ? 'On this device' : m.size + ', once'}</span>${rec ? '<em>Best for this device</em>' : ''}</button>`; };
  return `<div class="odsec" id="odsec"><h3>AI on this device</h3><p class="s m">An open model that runs on this ${best === 'pocket' ? 'phone' : 'computer'}, offline once downloaded (the download comes from Hugging Face). It answers the buttons on a topic (Explain, Why, Where people go wrong, A case). Other questions still go to Mess's free AI. Each device downloads its own.</p>
  <label class="s odok"><input type="checkbox" data-a="odok" ${db.odOk ? 'checked' : ''}> I'm 18 or over, and I won't type patient details</label>
  <div class="odtiles" role="group" aria-label="Pick a model for this device">${tile('pocket')}${tile('desk')}</div>
  ${loading ? `<p class="s" role="status">Downloading ${OD_MODELS[od.k].name}… ${od.pct}%</p>${odBar(od.pct)}` : ''}
  ${od.err ? `<p class="s m" role="status">${od.err === 'nogpu' ? "This browser can't run it (no WebGPU)." : "Couldn't set it up on this device. Mess's free AI still works."}</p>` : ''}
  ${here ? `<div class="row" style="gap:8px;margin-top:10px"><button class="pill ${db.odOn ? 'on' : ''}" data-a="odon" aria-pressed="${!!db.odOn}">${db.odOn ? 'Using it for the topic buttons' : 'Use it for the topic buttons'}</button><button class="tlink s" data-a="odforget">Delete it from this device</button></div>` : ''}
  <p class="s m" style="margin:8px 0 0">Answers are labelled "AI answer · not checked", like any AI. Qwen3 (Apache-2.0) via WebLLM (Apache-2.0).</p></div>`;
}
function odPaint() { const s = document.getElementById('odsec'); if (s) s.outerHTML = odRow(); }
Object.assign(act, {
  odok: () => { db.odOk = !db.odOk; save(); odPaint(); },
  odpick: async (k) => { if (!OD_MODELS[k] || !db.odOk) return; if (odHere() === k) return; if (odHere()) await odForget(); od.eng = null; odLoad(k).then(() => { db.odOn = true; save(); odPaint(); toast(OD_MODELS[k].name + ' is ready on this device.'); }, () => odPaint()); odPaint(); },
  odon: () => { db.odOn = !db.odOn; save(); odPaint(); },
  odforget: async () => { await odForget(); db.odOn = false; save(); odPaint(); toast('Deleted from this device.'); }
});
