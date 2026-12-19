// Mess · readaloud.js · Read a story aloud (12 Dec 2026; Sofia "All" + "yeahhh natural voice", knowledge/claude/open-models-teardown.md §3).
// A speaker icon at the top of a story reads it from the start: the idea, then each step's heading and points (not the folded
// "Go deeper" or full wording). The line being read is highlighted and kept in view. A small bar has pause/play, speed and stop.
// Voices: the device's best British voice (free, no download; Me > Read aloud picks another), or the opt-in Natural voice:
// Kokoro-82M (Apache-2.0), ~92 MB once from Hugging Face, run on this device by kokoro-js (Apache-2.0), which includes
// eSpeak NG (GPL-3.0-or-later) for pronunciation: served as its own file, assets/kk/, with its licence and source links.
// The download is per device (localStorage 'mess-kk'), never automatic. Nothing read aloud leaves the device.
const RD_RATES = [0.8, 1, 1.25];
const RD_SAY = [[/\be\.g\./gi, 'for example'], [/\bi\.e\./gi, 'that is'], [/\bvs\.?(?=\s)/gi, 'versus'], [/\s&\s/g, ' and '], [/→/g, ', leading to, '], [/↑/g, ' raised '], [/↓/g, ' lowered '], [/\s[–—]\s/g, ', ']];
let rd = null, kkP = null, kkState = '';
const rdKKHere = () => { try { return localStorage.getItem('mess-kk') === '1'; } catch (e) { return false; } };
const rdNatural = () => !!db.rdNatural && rdKKHere() && kkState !== 'failed';
const rdBase = () => { const s = document.querySelector('script[src*="js/readaloud.js"]'); return s ? s.src.replace(/js\/readaloud\.js.*$/, '') : new URL('./', location.href).href; };
function rdVoices() { const all = window.speechSynthesis ? speechSynthesis.getVoices() : []; const gb = all.filter(v => /^en[-_]GB/i.test(v.lang)), en = all.filter(v => /^en/i.test(v.lang)); const good = (v) => /enhanced|premium|natural|neural|google uk/i.test(v.name) ? 0 : 1; return [...gb.sort((a, b) => good(a) - good(b)), ...en.filter(v => !gb.includes(v))]; }
function rdDeviceVoice() { const vs = rdVoices(); return vs.find(v => v.name === db.rdVoice) || vs[0] || null; }
const rdClean = (t) => RD_SAY.reduce((s, [re, w]) => s.replace(re, w), String(t || '')).replace(/\s+/g, ' ').trim();
function rdLines(root) {
  const out = [], add = (el) => { if (!el) return; const c = el.cloneNode(true); c.querySelectorAll('details, button, .sfull, .predq, .rdignore').forEach(x => x.remove()); const t = rdClean(c.textContent); if (t) out.push({ el, t }); };
  add(root.querySelector('.sidea'));
  root.querySelectorAll('.ssteps > .sstep').forEach(st => { add(st.querySelector(':scope > h2')); st.querySelectorAll(':scope > ul.nlist > li').forEach(add); });
  (root.querySelectorAll('.sremember li') || []).forEach(add);
  return out;
}
function kkLoad() {
  if (kkP) return kkP; kkState = 'loading'; rdBarPaint();
  kkP = (async () => {
    const K = window.MESS_KK || await import(rdBase() + 'assets/kk/kokoro.web.js');
    if (K.env) K.env.wasmPaths = { mjs: rdBase() + 'assets/kk/ort-wasm-simd-threaded.jsep.module.js', wasm: rdBase() + 'assets/kk/ort-wasm-simd-threaded.jsep.wasm' };
    const tts = await K.KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX', { dtype: 'q8', device: 'wasm' });
    kkState = 'ready'; try { localStorage.setItem('mess-kk', '1'); } catch (e) { }
    return tts;
  })().catch((e) => { kkState = 'failed'; kkP = null; throw e; });
  return kkP;
}
async function kkForget() { kkP = null; kkState = ''; try { localStorage.removeItem('mess-kk'); } catch (e) { } db.rdNatural = false; save();
  try { for (const k of await caches.keys()) { const c = await caches.open(k); for (const r of await c.keys()) if (/Kokoro-82M/i.test(r.url)) await c.delete(r); } } catch (e) { } }
// ---------- playing
function rdStart() {
  const root = document.querySelector('.story'); if (!root) return; rdStop();
  const lines = rdLines(root); if (!lines.length) return;
  rd = { lines, i: 0, on: true, n: root.dataset.n, gen: 0, audio: null, next: null, watch: setInterval(rdWatch, 250) };
  rdBarPaint(); rdPlay();
}
function rdMark() { document.querySelectorAll('.rdnow').forEach(e => e.classList.remove('rdnow')); if (!rd) return; const l = rd.lines[rd.i]; if (!l) return; l.el.classList.add('rdnow'); const r = l.el.getBoundingClientRect(); if (r.top < 70 || r.bottom > innerHeight - 150) l.el.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
function rdPlay() {
  if (!rd || !rd.on) return; if (rd.i >= rd.lines.length) { rdStop(); return; }
  const g = ++rd.gen, l = rd.lines[rd.i], rate = RD_RATES.includes(db.rdRate) ? db.rdRate : 1, done = () => { if (!rd || rd.gen !== g || !rd.on) return; rd.i++; rdPlay(); };
  rdMark(); rdBarPaint();
  if (rdNatural()) { rdKK(l.t, rate, g).then(done, () => { if (!rd || rd.gen !== g) return; kkState = 'failed'; toast('The natural voice stopped working here, so this is the device voice.'); rdSpeak(l.t, rate, done); }); return; }
  rdSpeak(l.t, rate, done);
}
function rdSpeak(t, rate, done) { if (!window.speechSynthesis) { rdStop(); toast("This browser can't read aloud."); return; } speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t), v = rdDeviceVoice(); if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-GB'; u.rate = rate; u.onend = done; u.onerror = (e) => { if (e.error !== 'interrupted' && e.error !== 'canceled') done(); }; speechSynthesis.speak(u); }
async function rdKKMake(t, rate) { const tts = await kkLoad(); const a = await tts.generate(t, { voice: db.rdKKVoice || 'bf_emma', speed: rate }); return a; }
async function rdKK(t, rate, g) {
  const a = rd.next && rd.next.t === t ? await rd.next.p : await rdKKMake(t, rate); if (!rd || rd.gen !== g) return;
  const nx = rd.lines[rd.i + 1]; if (nx) rd.next = { t: nx.t, p: rdKKMake(nx.t, rate).catch(() => null) }; // the next line is made while this one plays
  const ac = rd.ac = rd.ac || new (window.AudioContext || window.webkitAudioContext)(), buf = ac.createBuffer(1, a.audio.length, a.sampling_rate); buf.copyToChannel(a.audio, 0);
  const src = ac.createBufferSource(); src.buffer = buf; src.connect(ac.destination); rd.audio = src;
  await new Promise(ok => { src.onended = ok; src.start(); });
}
function rdPause() { if (!rd) return; rd.on = !rd.on; if (rd.on) { if (rd.ac && rd.ac.state === 'suspended' && rd.audio) rd.ac.resume(); else if (window.speechSynthesis && speechSynthesis.paused) speechSynthesis.resume(); else rdPlay(); } else { if (window.speechSynthesis) speechSynthesis.pause(); if (rd.ac) rd.ac.suspend(); } rdBarPaint(); }
function rdStop() { if (window.speechSynthesis) speechSynthesis.cancel(); if (rd) { clearInterval(rd.watch); rd.gen++; try { if (rd.audio) rd.audio.stop(); } catch (e) { } if (rd.ac) rd.ac.close().catch(() => { }); } rd = null; document.querySelectorAll('.rdnow').forEach(e => e.classList.remove('rdnow')); rdBarPaint(); }
const RD_SVG = { play: '<path d="M8 5v14l11-7z" fill="currentColor"/>', pause: '<path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/>', stop: '<path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" fill="none"/>', say: '<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round"/>' };
const rdIcon = (k) => `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">${RD_SVG[k]}</svg>`;
function rdBarPaint() {
  let b = document.getElementById('rdbar'); if (!rd) { if (b) b.remove(); return; }
  if (!b) { b = document.createElement('div'); b.id = 'rdbar'; b.className = 'rdbar'; b.setAttribute('role', 'region'); b.setAttribute('aria-label', 'Reading aloud'); document.body.appendChild(b); }
  const rate = RD_RATES.includes(db.rdRate) ? db.rdRate : 1, loading = rdNatural() && kkState === 'loading';
  if (!b.firstChild) b.innerHTML = '<button class="ib" data-a="rdpause"></button><span class="rdwhere s" aria-live="polite"></span><button class="rdrate" data-a="rdrate"></button><button class="ib" data-a="rdstop" aria-label="Stop reading">' + rdIcon('stop') + '</button>';
  const pb = b.querySelector('[data-a=rdpause]'), lab = rd.on ? 'Pause' : 'Play'; if (pb.getAttribute('aria-label') !== lab) { pb.setAttribute('aria-label', lab); pb.innerHTML = rdIcon(rd.on ? 'pause' : 'play'); }
  b.querySelector('.rdwhere').textContent = loading ? 'Getting the voice ready…' : `${Math.min(rd.i + 1, rd.lines.length)} of ${rd.lines.length}`;
  const rb = b.querySelector('.rdrate'); rb.textContent = rate + '×'; rb.setAttribute('aria-label', `Speed ${rate} times`);
}
// The story's speaker button.
const rdBtn = () => `<button class="ib rdbtn rdignore" data-a="rdplay" aria-label="Read this story aloud" title="Read aloud">${rdIcon('say')}</button>`;
// ---------- Me > Read aloud
function rdRow() {
  const vs = rdVoices(), cur = rdDeviceVoice(), here = rdKKHere(), nat = !!db.rdNatural && here;
  const kv = [['bf_emma', 'Emma'], ['bf_isabella', 'Isabella'], ['bm_george', 'George'], ['bm_lewis', 'Lewis']];
  return `<section class="prow rdrow" id="readaloud"><h2 style="margin:0">Read aloud</h2><p class="s m" style="margin:4px 0 12px">Tap the speaker at the top of a story. It reads on this device, nothing is sent anywhere.</p>
  <div class="row" style="gap:6px" role="group" aria-label="Voice"><button class="pill ${nat ? '' : 'on'}" data-a="rdvoicekind" data-v="device" aria-pressed="${!nat}">This device’s voice</button><button class="pill ${nat ? 'on' : ''}" data-a="rdvoicekind" data-v="natural" aria-pressed="${nat}">Natural voice${here ? '' : ' (92 MB, once)'}</button></div>
  ${nat ? `<div class="row" style="margin-top:10px;gap:6px">${kv.map(([k, n]) => `<button class="pill ${(db.rdKKVoice || 'bf_emma') === k ? 'on' : ''}" data-a="rdkkvoice" data-v="${k}" aria-pressed="${(db.rdKKVoice || 'bf_emma') === k}">${n}</button>`).join('')}<button class="tlink s" data-a="rdtry">Hear it</button></div><p class="s m" style="margin:8px 0 0">Kokoro, an open voice model, kept on this device. <button class="tlink s" data-a="rdkkforget">Delete it from this device</button> · <a class="tlink s" href="assets/kk/NOTICE.txt" target="_blank" rel="noopener">Licences</a></p>`
    : vs.length ? `<label class="s" style="display:block;margin-top:10px">Voice <select class="f" id="rdvoice" style="max-width:280px;min-height:40px">${vs.map(v => `<option ${cur && v.name === cur.name ? 'selected' : ''}>${esc(v.name)}</option>`).join('')}</select></label> <button class="tlink s" data-a="rdtry">Hear it</button>` : '<p class="s m">This browser has no voices to read with.</p>'}
  ${kkState === 'loading' ? '<p class="s m" role="status">Downloading the natural voice…</p>' : kkState === 'failed' ? '<p class="s m" role="status">The natural voice couldn’t start on this device. The device voice still works.</p>' : ''}</section>`;
}
Object.assign(act, {
  rdplay: () => { if (rd && rd.n === (document.querySelector('.story') || {}).dataset?.n) { rdPause(); return; } rdStart(); },
  rdpause: () => rdPause(),
  rdstop: () => rdStop(),
  rdrate: () => { const r = RD_RATES.includes(db.rdRate) ? db.rdRate : 1; db.rdRate = RD_RATES[(RD_RATES.indexOf(r) + 1) % RD_RATES.length]; save(); if (rd) { rd.next = null; const i = rd.i; rd.gen++; if (window.speechSynthesis) speechSynthesis.cancel(); try { if (rd.audio) rd.audio.stop(); } catch (e) { } rd.i = i; rd.on = true; rdPlay(); } rdBarPaint(); },
  rdvoicekind: async (v) => { if (v === 'device') { db.rdNatural = false; save(); render(); return; } db.rdNatural = true; save(); if (rdKKHere() && kkState !== 'failed') { render(); return; } render(); try { await kkLoad(); } catch (e) { db.rdNatural = false; save(); } render(); },
  rdkkvoice: (v) => { if (!/^b[fm]_[a-z]+$/.test(v)) return; db.rdKKVoice = v; save(); render(); },
  rdkkforget: async () => { await kkForget(); render(); toast('Deleted from this device.'); },
  rdvoice: () => { const e = document.getElementById('rdvoice'); if (e) { db.rdVoice = e.value; save(); } },
  rdtry: () => { const t = 'Revision’s usually a mess. This one’s free.'; if (rdNatural()) rdKKMake(t, 1).then(a => { const ac = new (window.AudioContext || window.webkitAudioContext)(), buf = ac.createBuffer(1, a.audio.length, a.sampling_rate); buf.copyToChannel(a.audio, 0); const s = ac.createBufferSource(); s.buffer = buf; s.connect(ac.destination); s.onended = () => ac.close(); s.start(); }, () => toast('The natural voice couldn’t start here.')); else rdSpeak(t, 1, () => { }); }
});
// Leaving the story stops reading; a redraw of the same story keeps the place (boot.js replaces render, so this watches instead).
function rdWatch() { if (!rd) return; const root = document.querySelector('.story'); if (!root || root.dataset.n !== rd.n) { rdStop(); return; } const l = rd.lines[rd.i]; if (l && !l.el.isConnected) { const L = rdLines(root); if (L.length === rd.lines.length) L.forEach((x, k) => { rd.lines[k].el = x.el; }); rdMark(); } }
document.addEventListener('change', (e) => { if (e.target && e.target.id === 'rdvoice') act.rdvoice(); });
if (window.speechSynthesis) speechSynthesis.addEventListener && speechSynthesis.addEventListener('voiceschanged', () => { if (ui.page === 'Profile' && document.getElementById('readaloud')) render(); });
