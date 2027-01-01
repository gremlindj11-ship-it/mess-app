// Mess · lecaudio.js · A lecture recording into words, with the student's own key. Fetched when a recording is dropped in (lecRecSegs, import.js).
const LEC_SEND_MAX = 24 * 1024 * 1024;
function lecWav(data, rate) { const b = new ArrayBuffer(44 + data.length * 2), v = new DataView(b), w = (o, t) => [...t].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0))); w(0, 'RIFF'); v.setUint32(4, 36 + data.length * 2, true); w(8, 'WAVE'); w(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, rate, true); v.setUint32(28, rate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, data.length * 2, true); for (let i = 0; i < data.length; i++) { const x = Math.max(-1, Math.min(1, data[i])); v.setInt16(44 + i * 2, x < 0 ? x * 0x8000 : x * 0x7fff, true); } return new Blob([b], { type: 'audio/wav' }); }
// Too big to send: turn it into small speech-quality pieces in the browser (16 kHz, mono, 10 minutes each).
async function lecSplitAudio(f) {
  const AC = window.OfflineAudioContext || window.webkitOfflineAudioContext; if (!AC) throw new Error('nosplit');
  const RATE = 16000, ctx = new AC(1, RATE, RATE); let buf;
  try { buf = await ctx.decodeAudioData(await f.arrayBuffer()); } catch (e) { throw new Error('nosplit'); }
  if (buf.duration > 4 * 3600) throw new Error('toolong');
  const n = buf.length, mono = new Float32Array(n); for (let ch = 0; ch < buf.numberOfChannels; ch++) { const d = buf.getChannelData(ch); for (let i = 0; i < n; i++) mono[i] += d[i] / buf.numberOfChannels; }
  const step = RATE * 600, out = []; for (let i = 0; i < n; i += step) out.push({ blob: lecWav(mono.subarray(i, Math.min(n, i + step)), RATE), at: i / RATE });
  return out;
}
async function lecTranscribe(f, say) {
  const W = lecWhisper(); if (!W) throw new Error('nowhisper');
  const pieces = f.size <= LEC_SEND_MAX ? [{ blob: f, at: 0, name: f.name }] : (say('Getting the sound out of ' + f.name + '. Big files take a minute'), await lecSplitAudio(f));
  const segs = [];
  for (let k = 0; k < pieces.length; k++) {
    say('Turning the recording into text' + (pieces.length > 1 ? ' (' + (k + 1) + ' of ' + pieces.length + ')' : ''));
    for (let tryN = 0; ; tryN++) {
      const fd = new FormData(); fd.append('file', pieces[k].blob, pieces[k].name || 'part' + k + '.wav'); fd.append('model', W.model); fd.append('response_format', 'verbose_json'); fd.append('language', 'en');
      let res; try { res = await fetch(W.url, { method: 'POST', headers: { authorization: 'Bearer ' + W.key }, body: fd, ...inTime(300) }); } catch (e) { throw new Error('Couldn’t reach ' + W.n + ' to turn the recording into text.'); }
      const data = await res.json().catch(() => ({}));
      if (res.ok) { (data.segments || []).forEach(x => segs.push({ t: pieces[k].at + (+x.start || 0), text: String(x.text || '').trim() })); if (!(data.segments || []).length && data.text) segs.push({ t: pieces[k].at, text: String(data.text) }); break; }
      if ((res.status === 429 || res.status === 503) && tryN < 3) { const secs = Math.min(120, +(res.headers.get('retry-after') || 0) || 30 * (tryN + 1)); say('Waiting ' + secs + ' seconds for ' + W.n + '’s free limit'); await new Promise(r => setTimeout(r, secs * 1000)); continue; }
      if (res.status === 413) throw new Error('toolong');
      throw new Error(W.n + ': ' + ((data.error && data.error.message) || 'couldn’t turn the recording into text'));
    }
  }
  return segs.map(x => ({ t: x.t, text: x.text.replace(LEC_FILLER, '').replace(/\s+/g, ' ').trim() })).filter(x => x.text);
}
