// Mess · readaloud.js · Read a story aloud (12 Dec 2026; Sofia "All" + "yeahhh natural voice", knowledge/claude/open-models-teardown.md §3).
// A speaker icon at the top of a story reads it from the start: the idea, then each step's heading and points (not the folded
// "Go deeper" or full wording). The line being read is highlighted and kept in view. A small bar has pause/play, speed and stop.
// Voices: the device's best British voice (free, no download; Me > Read aloud picks another), or the opt-in Natural voice:
// Kokoro-82M (Apache-2.0), ~92 MB once from Hugging Face, run on this device by kokoro-js (Apache-2.0), which includes
// eSpeak NG (GPL-3.0-or-later) for pronunciation: served as its own file, assets/kk/, with its licence and source links.
// The download is per device (localStorage 'mess-kk'), never automatic. Nothing read aloud leaves the device.
const RD_RATES = [0.8, 1, 1.25];
const RD_SAY = [[/\be\.g\./gi, 'for example'], [/\bi\.e\./gi, 'that is'], [/\bvs\.?(?=\s)/gi, 'versus'], [/\s&\s/g, ' and '], [/→/g, ', leading to, '], [/↑/g, ' raised '], [/↓/g, ' lowered '], [/\s[–—]\s/g, ', '],
  // said the way people say them (15 Dec 2026, for the recorded Mess voice and device voices alike)
  [/\bthe \+/g, 'the plus'], [/\band\/or\b/g, 'and or'], [/\bI\/II\b/g, 'one or two'], [/\bIII([ab])\b/g, (m, x) => 'three ' + x.toUpperCase()], [/\b(angiotensin) II\b/gi, '$1 two'], [/([A-Za-z])\/(?=[A-Za-z])/g, '$1 or '],
  [/\besp\.(?=\s)/g, 'especially'], [/\bmmHg\b/g, 'millimetres of mercury'], [/\bPATHWAY\b/g, 'Pathway'],
  [/\b(AS|GAD|PAD|COPD|IE|LA|PA)(s?)\b/g, (m, w, s) => w.split('').join(' ') + s]];
let rd = null, kkP = null, kkState = '';
const rdKKHere = () => { try { return localStorage.getItem('mess-kk') === '1'; } catch (e) { return false; } };
const rdKind = () => ['rec', 'device', 'natural'].includes(db.rdKind) ? db.rdKind : db.rdNatural ? 'natural' : 'rec'; // rec = the Mess voice, recorded ahead (default)
const rdNatural = () => rdKind() === 'natural' && rdKKHere() && kkState !== 'failed';
// ---------- the Mess voice: one MP3 per live story, made ahead with Kokoro (voice Emma, Sofia's pick 15 Dec 2026) by tests/voice/render.py,
// with cue times per line in assets/voice/voice.json. A line that changed since the recording is read by the device voice.
let rvP = null;
const rvLoad = () => rvP || (rvP = fetch(rdBase() + 'assets/voice/voice.json', inTime(15)).then(r => r.ok ? r.json() : null).catch(() => null).then(j => { if (!j) rvP = null; return j; }));
function rvSetup(e) {
  const cues = new Map(e.c.map(([k, s, t]) => [k, [s, t]])); rd.lines.forEach(l => { l.c = cues.get(rdKey(l.t)) || null; });
  if (!rd.lines.some(l => l.c)) return;
  const a = new Audio(rdBase() + 'assets/voice/' + e.f); a.preload = 'auto'; a.preservesPitch = true;
  const me = rd; rd.rec = { a, poll: setInterval(rvTick, 120) };
  a.addEventListener('timeupdate', rvTick);
  a.addEventListener('ended', () => { if (rd === me) rdStop(); });
  a.addEventListener('error', () => { if (rd !== me || !rd.rec) return; clearInterval(rd.rec.poll); rd.rec = null; toast('The recording didn’t load, so this is the device voice.'); rd.gen++; rdPlay(); });
  const ms = navigator.mediaSession; if (ms && window.MediaMetadata) { try {
    ms.metadata = new MediaMetadata({ title: rd.n, artist: 'Mess', album: 'Read aloud', artwork: [{ src: rdBase() + 'assets/mess-icon-512.png', sizes: '512x512', type: 'image/png' }] });
    [['play', () => { if (rd && !rd.on) rdPause(); }], ['pause', () => { if (rd && rd.on) rdPause(); }], ['previoustrack', () => act.rdback()], ['nexttrack', () => act.rdnext()], ['stop', () => rdStop()]].forEach(([k, f]) => { try { ms.setActionHandler(k, f); } catch (x) { } });
  } catch (x) { } }
}
// Moves the highlight on as the recording plays. Lines that follow on in the file play straight through (and keep going with the
// page in the background); anything else is a seek in rdPlay.
function rvTick() {
  if (!rd || !rd.rec || !rd.on) return; const t = rd.rec.a.currentTime; let moved = false;
  for (;;) {
    const l = rd.lines[rd.i]; if (!l || !l.c || t < l.c[1] - 0.02) break;
    const nx = rd.lines[rd.i + 1]; rd.i++; moved = true;
    if (!nx) { rdStop(); return; }
    if (!(nx.c && nx.c[0] >= l.c[1] - 0.01 && nx.c[0] - l.c[1] < 1.5)) { rd.gen++; rdPlay(); return; }
  }
  if (moved) { rdMark(); rdBarPaint(); }
}
const rdBase = () => { const s = document.querySelector('script[src*="js/readaloud.js"]'); return s ? s.src.replace(/js\/readaloud\.js.*$/, '') : new URL('./', location.href).href; };
function rdVoices() { const all = window.speechSynthesis ? speechSynthesis.getVoices() : []; const gb = all.filter(v => /^en[-_]GB/i.test(v.lang)), en = all.filter(v => /^en/i.test(v.lang)); const good = (v) => /enhanced|premium|natural|neural|google uk/i.test(v.name) ? 0 : 1; return [...gb.sort((a, b) => good(a) - good(b)), ...en.filter(v => !gb.includes(v))]; }
function rdDeviceVoice() { const vs = rdVoices(); return vs.find(v => v.name === db.rdVoice) || vs[0] || null; }
const rdKey = (t) => { let h = 5381; for (let i = 0; i < t.length; i++) h = ((h * 33) ^ t.charCodeAt(i)) >>> 0; return h.toString(36); }; // the line's name in app/assets/voice/voice.json (tests/voice/render.py makes the same)
const rdClean = (t) => RD_SAY.reduce((s, [re, w]) => s.replace(re, w), String(t || '')).replace(/\s+/g, ' ').trim();
// A topic name inside a sentence is a button too (.slink) and must be read: until 24 Dec 2026 it was skipped, so a point was heard as
// "in patients with , , obesity".
// t is the line as shown, which names its recording; what a voice is given is rdOut (reading.js: 999 as "nine nine nine", a step's number as "Step 1").
const rdOut = (l) => l.r !== undefined && typeof rdSay === 'function' ? rdSay(l.r, l.h) : l.t;
function rdLines(root) {
  const out = [], add = (el) => { if (!el) return; const c = el.cloneNode(true); c.querySelectorAll('details, button:not(.slink), .sfull, .predq, .rdignore').forEach(x => x.remove()); c.querySelectorAll('.uksoft').forEach(x => x.replaceWith('. ' + x.textContent + '.')); const r = c.textContent, t = rdClean(r).replace(/([.!?])\s*\.\s/g, '$1 '); if (t) out.push({ el, t, r, h: /^H\d$/.test(el.tagName) }); }; // the UK label is said too, as its own sentence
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
async function kkForget() { kkP = null; kkState = ''; try { localStorage.removeItem('mess-kk'); } catch (e) { } db.rdNatural = false; if (db.rdKind === 'natural') db.rdKind = 'rec'; save();
  try { for (const k of await caches.keys()) { const c = await caches.open(k); for (const r of await c.keys()) if (/Kokoro-82M/i.test(r.url)) await c.delete(r); } } catch (e) { } }
// ---------- playing
// What can be read: an open paper, a story, or anything marked data-rd (a question, a card). js/reading.js knows how to say a question, and holds the Aa settings.
const rdRoot = () => document.querySelector('#examfull [data-rd]') || document.querySelector('.story, [data-rd]'), rdKeyOf = (r) => r ? r.dataset.rd || r.dataset.n : '';
const aaSet = () => { const r = db.read && typeof db.read === 'object' ? db.read : {}, n = (x) => x === 1 || x === 2 ? x : 0; return { z: n(r.z), s: n(r.s), f: r.f === 'od' ? 'od' : '' }; };
let READ_LOAD = null;
function readLoad() { if (typeof aaPaint === 'function') return Promise.resolve(); if (READ_LOAD) return READ_LOAD; const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'js/reading.css'; document.head.append(l); return READ_LOAD = loadScript('js/reading.js', () => typeof aaPaint === 'function').catch(() => { READ_LOAD = null; l.remove(); toast('That didn’t load. Try again when you’re online.'); }); }
const aaBtn = () => `<button class="ib aabtn rdignore" data-a="aaopen" aria-label="Easier reading: size, spacing and letters" title="Easier reading" aria-haspopup="dialog">Aa</button>`;
const rdTools = () => { readLoad(); return `<span class="rdtools rdignore">${aaBtn()}<button class="ib rdbtn" data-a="rdplay" aria-label="Read this aloud" title="Read aloud">${rdIcon('say')}</button></span>`; };
function rdStart() {
  const root = rdRoot(); if (!root) return; rdStop(); if (root.dataset.rd && typeof rdqLines !== 'function') { readLoad().then(() => { if (typeof rdqLines === 'function') rdStart(); }); return; }
  const lines = root.dataset.rd ? rdqLines(root) : rdLines(root); if (!lines.length) return;
  const me = rd = { lines, i: 0, on: true, n: rdKeyOf(root), gen: 0, audio: null, next: null, rec: null, watch: setInterval(rdWatch, 250) };
  if (rdKind() !== 'rec' || root.dataset.rd) { rdBarPaint(); rdPlay(); return; }
  rd.wait = true; rdBarPaint();
  rvLoad().then(m => { if (rd !== me) return; const e = m && m.s && m.s[me.n]; if (e) rvSetup(e); rd.wait = false; rdPlay(); });
}
function rdMark() { document.querySelectorAll('.rdnow').forEach(e => e.classList.remove('rdnow')); if (!rd) return; const l = rd.lines[rd.i]; if (!l) return; l.el.classList.add('rdnow'); const r = l.el.getBoundingClientRect(); if (r.top < 70 || r.bottom > innerHeight - 150) l.el.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
function rdPlay() {
  if (!rd || !rd.on) return; if (rd.i >= rd.lines.length) { rdStop(); return; }
  const g = ++rd.gen, l = rd.lines[rd.i], rate = RD_RATES.includes(db.rdRate) ? db.rdRate : 1, done = () => { if (!rd || rd.gen !== g || !rd.on) return; rd.i++; rdPlay(); };
  rdMark(); rdBarPaint();
  if (rd.rec && l.c) { const a = rd.rec.a; a.playbackRate = rate; if (a.currentTime < l.c[0] - 0.35 || a.currentTime > l.c[1] - 0.05) a.currentTime = l.c[0]; const p = a.play(); if (p && p.catch) p.catch(() => { if (rd && rd.gen === g) { rd.on = false; rdBarPaint(); } }); return; }
  if (rd.rec) rd.rec.a.pause();
  if (rdNatural()) { rdKK(rdOut(l), rate, g).then(done, () => { if (!rd || rd.gen !== g) return; kkState = 'failed'; toast('The natural voice stopped working here, so this is the device voice.'); rdSpeak(rdOut(l), rate, done); }); return; }
  rdSpeak(rdOut(l), rate, done);
}
// The device's own voice. It can fail without a word: end the moment it starts, never start, or answer with an error, and reading then ran
// through every line in silence (Sofia, 23 Dec 2026: "voice i dont htink works"). So a line only counts as read if the voice really
// started. If not, it is tried once more with a voice kept on the device; if that fails too, reading stops and says so.
function rdSpeak(t, rate, done, again) {
  const S = window.speechSynthesis; if (!S) { rdStop(); toast("This browser can't read aloud."); return; }
  const me = rd, g = rd && rd.gen, mine = () => rd === me && (!rd || rd.gen === g), busy = S.speaking || S.pending, vs = rdVoices(), v = again ? vs.find(x => x.localService !== false) || null : rdDeviceVoice();
  const u = new SpeechSynthesisUtterance(t), t0 = Date.now(); let started = false, over = false, w = 0;
  const end = (ok) => { if (over) return; over = true; clearTimeout(w); if (!mine()) return; if (ok) { done(); return; } if (!again) { S.cancel(); setTimeout(() => { if (mine() && (!rd || rd.on)) rdSpeak(t, rate, done, true); }, 250); return; } rdDumb(); };
  if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-GB'; u.rate = rate;
  u.onstart = () => { started = true; clearTimeout(w); };
  u.onend = () => end(started || Date.now() - t0 > 60);
  u.onerror = (e) => { if (e.error !== 'interrupted' && e.error !== 'canceled') end(false); else { over = true; clearTimeout(w); } };
  const wait = () => { w = setTimeout(() => { if (started || over || !mine()) return; if (rd && !rd.on) { wait(); return; } end(false); }, Number(window.MESS_RD_WAIT) || 5000); };
  S.cancel(); const say = () => { if (!mine() || over) return; S.speak(u); wait(); };
  if (busy) setTimeout(say, 60); else say(); // some browsers drop a line spoken in the same moment as a cancel
}
function rdDumb() { rdStop(); toast("This device's voice didn't start, so Mess can't read this part. Check the sound, or pick another voice in You › Read aloud."); }
async function rdKKMake(t, rate) { const tts = await kkLoad(); const a = await tts.generate(t, { voice: db.rdKKVoice || 'bf_emma', speed: rate }); return a; }
async function rdKK(t, rate, g) {
  const a = rd.next && rd.next.t === t ? await rd.next.p : await rdKKMake(t, rate); if (!rd || rd.gen !== g) return;
  const nx = rd.lines[rd.i + 1]; if (nx) rd.next = { t: rdOut(nx), p: rdKKMake(rdOut(nx), rate).catch(() => null) }; // the next line is made while this one plays
  const ac = rd.ac = rd.ac || new (window.AudioContext || window.webkitAudioContext)(), buf = ac.createBuffer(1, a.audio.length, a.sampling_rate); buf.copyToChannel(a.audio, 0);
  const src = ac.createBufferSource(); src.buffer = buf; src.connect(ac.destination); rd.audio = src;
  await new Promise(ok => { src.onended = ok; src.start(); });
}
function rdPause() { if (!rd) return; if (rd.rec) { rd.on = !rd.on; rd.gen++; if (window.speechSynthesis) speechSynthesis.cancel(); if (rd.on) rdPlay(); else rd.rec.a.pause(); rdBarPaint(); return; } rd.on = !rd.on; if (rd.on) { if (rd.ac && rd.ac.state === 'suspended' && rd.audio) rd.ac.resume(); else if (window.speechSynthesis && speechSynthesis.paused) speechSynthesis.resume(); else rdPlay(); } else { if (window.speechSynthesis) speechSynthesis.pause(); if (rd.ac) rd.ac.suspend(); } rdBarPaint(); }
function rdStop() { if (window.speechSynthesis) speechSynthesis.cancel(); if (rd) { clearInterval(rd.watch); rd.gen++; try { if (rd.audio) rd.audio.stop(); } catch (e) { } if (rd.ac) rd.ac.close().catch(() => { }); if (rd.rec) { clearInterval(rd.rec.poll); rd.rec.a.pause(); rd.rec.a.removeAttribute('src'); rd.rec.a.load(); } } rd = null; if (navigator.mediaSession) { try { navigator.mediaSession.metadata = null; } catch (x) { } } document.querySelectorAll('.rdnow').forEach(e => e.classList.remove('rdnow')); rdBarPaint(); }
const RD_SVG = { play: '<path d="M8 5v14l11-7z" fill="currentColor"/>', pause: '<path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/>', back: '<path d="M6 6h2v12H6zM19 6v12L9.5 12z" fill="currentColor"/>', stop: '<path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" fill="none"/>', say: '<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round"/>' };
const rdIcon = (k) => `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">${RD_SVG[k]}</svg>`;
function rdBarPaint() {
  let b = document.getElementById('rdbar'); if (!rd) { if (b) b.remove(); return; }
  if (!b) { b = document.createElement('div'); b.id = 'rdbar'; b.className = 'rdbar'; b.setAttribute('role', 'region'); b.setAttribute('aria-label', 'Reading aloud'); document.body.appendChild(b); }
  const rate = RD_RATES.includes(db.rdRate) ? db.rdRate : 1, loading = rd.wait || (rdNatural() && kkState === 'loading');
  if (!b.firstChild) b.innerHTML = '<button class="ib" data-a="rdback" aria-label="Back a line">' + rdIcon('back') + '</button><button class="ib" data-a="rdpause"></button><span class="rdwhere s" aria-live="polite"></span><button class="rdrate" data-a="rdrate"></button><button class="ib" data-a="rdstop" aria-label="Stop reading">' + rdIcon('stop') + '</button>';
  const pb = b.querySelector('[data-a=rdpause]'), lab = rd.on ? 'Pause' : 'Play'; if (pb.getAttribute('aria-label') !== lab) { pb.setAttribute('aria-label', lab); pb.innerHTML = rdIcon(rd.on ? 'pause' : 'play'); }
  b.querySelector('.rdwhere').textContent = loading ? 'Getting the voice ready…' : `${Math.min(rd.i + 1, rd.lines.length)} of ${rd.lines.length}`;
  const rb = b.querySelector('.rdrate'); rb.textContent = rate + '×'; rb.setAttribute('aria-label', `Speed ${rate} times`);
}
function rdJump(d) { if (!rd) return; const i = Math.max(0, Math.min(rd.lines.length - 1, rd.i + d)); rd.gen++; rd.next = null; if (window.speechSynthesis) speechSynthesis.cancel(); try { if (rd.audio) rd.audio.stop(); } catch (e) { } rd.i = i; const l = rd.lines[i]; if (rd.rec && l.c) rd.rec.a.currentTime = l.c[0]; rd.on = true; rdPlay(); }
// The story's speaker button.
const rdBtn = () => `<button class="ib rdbtn rdignore" data-a="rdplay" aria-label="Read this story aloud" title="Read aloud">${rdIcon('say')}</button>`;
// ---------- Me > Read aloud
function rdRow() {
  const vs = rdVoices(), cur = rdDeviceVoice(), here = rdKKHere(), kind = rdKind(), nat = kind === 'natural' && here, rec = kind === 'rec', pill = (v, on, t) => `<button class="pill ${on ? 'on' : ''}" data-a="rdvoicekind" data-v="${v}" aria-pressed="${on}">${t}</button>`;
  const kv = [['bf_emma', 'Emma'], ['bf_isabella', 'Isabella'], ['bm_george', 'George'], ['bm_lewis', 'Lewis']];
  return `<section class="prow rdrow" id="readaloud"><h2 style="margin:0">Read aloud</h2><p class="s m" style="margin:4px 0 12px">Tap the speaker on a story, a question or a card. Nothing you do is sent anywhere.</p>
  <div class="row" style="gap:6px" role="group" aria-label="Voice">${pill('rec', rec, 'Mess voice')}${pill('device', !rec && !nat, 'This device’s voice')}${pill('natural', nat, 'Other natural voices' + (here ? '' : ' (92 MB, once)'))}</div>
  ${rec ? `<p class="s m" style="margin:10px 0 0">Emma, recorded ahead for every story with Kokoro, an open voice model. Nothing to download first. Questions, cards and any line that changed since the recording are read by this device’s voice. <button class="icob tlink s" data-a="rdtry" title="Hear it" aria-label="Hear it">${SPEAK}</button></p>`
    : nat ? `<div class="row" style="margin-top:10px;gap:6px">${kv.map(([k, n]) => `<button class="pill ${(db.rdKKVoice || 'bf_emma') === k ? 'on' : ''}" data-a="rdkkvoice" data-v="${k}" aria-pressed="${(db.rdKKVoice || 'bf_emma') === k}">${n}</button>`).join('')}<button class="icob tlink s" data-a="rdtry" title="Hear it" aria-label="Hear it">${SPEAK}</button></div><p class="s m" style="margin:8px 0 0">Kokoro, an open voice model, kept on this device. <button class="tlink s" data-a="rdkkforget">Delete it from this device</button> · <a class="tlink s" href="assets/kk/NOTICE.txt" target="_blank" rel="noopener">Licences</a></p>`
    : vs.length ? `<label class="s" style="display:block;margin-top:10px">Voice <select class="f" id="rdvoice" style="max-width:280px;min-height:40px">${vs.map(v => `<option ${cur && v.name === cur.name ? 'selected' : ''}>${esc(v.name)}</option>`).join('')}</select></label> <button class="icob tlink s" data-a="rdtry" title="Hear it" aria-label="Hear it">${SPEAK}</button>` : '<p class="s m">This browser has no voices to read with.</p>'}
  ${kkState === 'loading' ? '<p class="s m" role="status">Downloading the natural voice…</p>' : kkState === 'failed' ? '<p class="s m" role="status">The natural voice couldn’t start on this device. The device voice still works.</p>' : ''}<p class="s m" style="margin:12px 0 0"><button class="tlink s" data-a="aaopen">Easier reading</button>: bigger text, wider spacing and OpenDyslexic letters.</p></section>`;
}
Object.assign(act, {
  aaopen: () => readLoad().then(() => { if (typeof aaShow === 'function') aaShow(); }),
  rdplay: () => { if (rd && rd.n === rdKeyOf(rdRoot())) { rdPause(); return; } rdStart(); },
  rdpause: () => rdPause(),
  rdback: () => rdJump(-1),
  rdnext: () => rdJump(1),
  rdstop: () => rdStop(),
  rdrate: () => { const r = RD_RATES.includes(db.rdRate) ? db.rdRate : 1; db.rdRate = RD_RATES[(RD_RATES.indexOf(r) + 1) % RD_RATES.length]; save(); if (rd) { rd.next = null; const i = rd.i; rd.gen++; if (window.speechSynthesis) speechSynthesis.cancel(); try { if (rd.audio) rd.audio.stop(); } catch (e) { } rd.i = i; rd.on = true; rdPlay(); } rdBarPaint(); },
  rdvoicekind: async (v) => { if (v === 'rec' || v === 'device') { db.rdKind = v; db.rdNatural = false; save(); render(); return; } if (v !== 'natural') return; db.rdKind = 'natural'; db.rdNatural = true; save(); if (rdKKHere() && kkState !== 'failed') { render(); return; } render(); try { await kkLoad(); } catch (e) { db.rdKind = 'rec'; db.rdNatural = false; save(); } render(); },
  rdkkvoice: (v) => { if (!/^b[fm]_[a-z]+$/.test(v)) return; db.rdKKVoice = v; save(); render(); },
  rdkkforget: async () => { await kkForget(); render(); toast('Deleted from this device.'); },
  rdvoice: () => { const e = document.getElementById('rdvoice'); if (e) { db.rdVoice = e.value; save(); } },
  rdtry: () => { const t = 'Revision’s usually a mess. This one’s free.'; if (rdKind() === 'rec') { rvLoad().then(m => { const e = m && Object.values(m.s || {})[0], c = e && e.c[0]; if (!c) { toast('The Mess voice didn’t load. Try again when you’re online.'); return; } const a = new Audio(rdBase() + 'assets/voice/' + e.f + '#t=' + c[1] + ',' + c[2]); window.RV_TRY = a; a.play().catch(() => toast('The Mess voice didn’t load. Try again when you’re online.')); }); return; } if (rdNatural()) rdKKMake(t, 1).then(a => { const ac = new (window.AudioContext || window.webkitAudioContext)(), buf = ac.createBuffer(1, a.audio.length, a.sampling_rate); buf.copyToChannel(a.audio, 0); const s = ac.createBufferSource(); s.buffer = buf; s.connect(ac.destination); s.onended = () => ac.close(); s.start(); }, () => toast('The natural voice couldn’t start here.')); else rdSpeak(t, 1, () => { }); }
});
// Leaving the story stops reading; a redraw of the same story keeps the place (boot.js replaces render, so this watches instead).
function rdWatch() { if (!rd) return; const root = rdRoot(); if (!root || rdKeyOf(root) !== rd.n) { rdStop(); return; } const l = rd.lines[rd.i]; if (l && !l.el.isConnected) { const L = root.dataset.rd ? rdqLines(root) : rdLines(root); if (L.length === rd.lines.length) L.forEach((x, k) => { rd.lines[k].el = x.el; }); rdMark(); } }
document.addEventListener('change', (e) => { if (e.target && e.target.id === 'rdvoice') act.rdvoice(); });
if (window.speechSynthesis) speechSynthesis.addEventListener && speechSynthesis.addEventListener('voiceschanged', () => { if (ui.page === 'Profile' && document.getElementById('readaloud')) render(); });
if (db.read) readLoad(); // a student who set easier reading sees it from the first screen
