// Mess · suggest.js · "Which topic is this?" (12 Dec 2026; Sofia "All" + decision 4, knowledge/claude/open-models-teardown.md section 4).
// When an import brings a heading that isn't one of Mess's topics, Mess offers up to three of its own topics as chips.
// NOTHING is filed until the student taps one; keeping it as a new topic is the default. Never claims to be sure.
// Chips come from word match on the heading and its points first (no download), then a small open model fills the rest:
// all-MiniLM-L6-v2 (Apache-2.0), downloaded once from Hugging Face (~23 MB) only when the student taps "Suggest more".
// It can only rank Mess's real topics (app/assets/topic-vecs.js, made from names, other names and areas by
// tests/suggest/build-vecs.mjs on a runner). The text never leaves the device. Dev set (68 items): word match finds the
// right topic in its top 3 for 50 of 63, word match + model for 55 (tests/suggest/out/report.json).
// Runs on WASM only (assets/tf/, self-hosted; WebGPU's runtime is over Cloudflare's 25 MB file limit).
const SG_MB = 23;
let sgP = null, sgState = '';  // '', 'loading', 'ready', 'failed'
const sgBase = () => { const s = document.querySelector('script[src*="js/suggest.js"]'); return s ? s.src.replace(/js\/suggest\.js.*$/, '') : new URL('./', location.href).href; };
const sgHave = () => !!(db.sgModel) && sgState !== 'failed';
function sgVecs() { return new Promise((ok, no) => { if (typeof TOPIC_VECS !== 'undefined') return ok(); const s = document.createElement('script'); s.src = sgBase() + 'assets/topic-vecs.js'; s.onload = () => ok(); s.onerror = () => no(new Error('vectors')); document.head.appendChild(s); }); }
function sgLoad() {
  if (sgP) return sgP; sgState = 'loading';
  sgP = (async () => {
    await sgVecs();
    const T = await import(sgBase() + 'assets/tf/transformers.min.js');
    T.env.allowLocalModels = false; T.env.useWasmCache = false;
    const w = T.env.backends.onnx.wasm; w.wasmPaths = { mjs: sgBase() + 'assets/tf/ort-wasm-simd-threaded.module.js', wasm: sgBase() + 'assets/tf/ort-wasm-simd-threaded.wasm' }; w.numThreads = 1; w.proxy = false;
    const ex = await (window.MESS_SG_PIPE || T.pipeline)('feature-extraction', TOPIC_VEC_MODEL, { dtype: 'q8', device: 'wasm' });
    const dec = {}; for (const [n, b] of Object.entries(TOPIC_VECS)) { const bin = atob(b), v = new Float32Array(bin.length); for (let i = 0; i < bin.length; i++) { const c = bin.charCodeAt(i); v[i] = (c > 127 ? c - 256 : c) / 127; } dec[n] = v; }
    sgState = 'ready'; db.sgModel = TOPIC_VEC_MODEL; save();
    return { ex, dec };
  })().catch((e) => { sgState = 'failed'; sgP = null; throw e; });
  return sgP;
}
// Rank Mess topics for a piece of text: [[name, closeness 0-1], ...], best first.
async function sgRank(text, n) {
  const { ex, dec } = await sgLoad();
  const q = (await ex(TOPIC_VEC_QPRE + String(text).slice(0, 2000), { pooling: 'mean', normalize: true })).data;
  return Object.entries(dec).map(([nm, v]) => { let s = 0; for (let i = 0; i < v.length; i++) s += q[i] * v[i]; return [nm, s]; }).sort((a, b) => b[1] - a[1]).slice(0, n || 3);
}
const sgText = (t) => [t.orig || t.name, ...Object.entries(t.sections || {}).flatMap(([h, ps]) => [h, ...(ps || []).map(p => typeof p === 'string' ? p : p && (p.t || p.text) || '')])].join('\n');
// Word-match chips need no download.
const sgWord = (t) => { const seen = new Set(); return topicsIn(sgText(t)).filter(n => TOPICS.has(n) && !seen.has(n) && seen.add(n)).slice(0, 3).map(n => [n, null]); };
function sgChips(t, k) {
  if (!t.isNew && !t.orig) return '';
  if (t.orig) return `<div class="sgrow"><span class="s m">Filed under <b>${esc(t.name)}</b> (was “${esc(t.orig)}”)</span><button class="tlink s" data-a="sgundo" data-v="${k}">Keep it as a new topic</button></div>`;
  const chips = (t.sg || sgWord(t)).slice(0, 3), busy = t.sgBusy;
  const more = t.sg ? '' : busy ? '<span class="s m sgbusy">Thinking…</span>' : `<button class="tlink s" data-a="sgmore" data-v="${k}">${sgHave() ? 'Suggest more' : `Suggest more (${SG_MB} MB, once)`}</button>`;
  const fail = t.sgFail ? `<span class="s m">${esc(t.sgFail)}</span>` : '';
  return `<div class="sgrow" role="group" aria-label="Which Mess topic is ${esc(t.name)}?"><span class="s m">${chips.length ? 'One of ours? Tap to file it there:' : 'Not one of Mess’s topics yet.'}</span>${chips.map(([n, s]) => `<button class="sgchip" data-a="sgpick" data-v="${k}|${esc(n)}"${s === null ? '' : ` style="--c:${Math.max(0.05, Math.min(1, (s - 0.2) / 0.6)).toFixed(2)}"`}>${esc(n)}${s === null ? '<small>named in it</small>' : '<i aria-hidden="true"></i>'}</button>`).join('')}${more}${fail}</div>`;
}
Object.assign(act, {
  sgpick: (v) => { const r = ui.lec && ui.lec.res, i = v.indexOf('|'), k = +v.slice(0, i), n = v.slice(i + 1), t = r && r.topics[k]; if (!t || !TOPICS.has(n)) return; t.orig = t.orig || t.name; t.name = n; t.isNew = false; lecPaint(); },
  sgundo: (v) => { const r = ui.lec && ui.lec.res, t = r && r.topics[+v]; if (!t || !t.orig) return; t.name = t.orig; delete t.orig; t.isNew = true; lecPaint(); },
  sgmore: async (v) => { const r = ui.lec && ui.lec.res, t = r && r.topics[+v]; if (!t || t.sgBusy) return; t.sgBusy = true; t.sgFail = ''; lecPaint();
    try { const word = sgWord(t), got = await sgRank(sgText(t), 6), out = [...word]; for (const [n, s] of got) if (out.length < 3 && !out.some(x => x[0] === n)) out.push([n, s]); t.sg = out; }
    catch (e) { t.sgFail = navigator.onLine === false ? 'Needs a connection the first time.' : 'Couldn’t load the suggester on this device. Pick a topic yourself, or keep it new.'; }
    t.sgBusy = false; if (ui.lec && ui.lec.res === r) lecPaint(); }
});
