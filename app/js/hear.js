// Mess · hear.js · Every microphone in Mess. Loaded the first time a page with a mic opens: with logs.js (placement.js), or by an OSCE station.
// ---------- the microphone: one way in for every mic in Mess (Placement, quick note, an OSCE patient), so none can go quiet on its own.
// Sofia, 30 Dec 2026: "listening works first time then ... clicked to look up and then mic not work anymore". The browser allows one listener at
// a time, and three things left a mic looking on, or silent, for good: a new one started before the last had let go (the browser drops it with
// "aborted" and says nothing), a listener that never says it has finished, and leaving the page while it was on. So: the last one is always ended
// and waited for, a dropped start is tried once more by itself, one that hangs is closed, and it always ends by saying why.
// hearStart({ on, words, end }): end(why) comes exactly once. why: 'heard', 'quiet', 'blocked', 'nomic', 'broken', 'none', 'stopped'.
// tests/mic-again.test.js runs every mic in Mess through all of it. A new mic must use this; the test fails if one makes its own.
const HEAR = { now: null, start: 5000, hush: 12000, close: 3000 };
const micLeave = () => { HEAR.now.drop(); if (typeof MIC !== 'undefined') { MIC = null; MIC_SAY = ''; } ui.o.listening = false; ui.o.mic = null; };
document.addEventListener('visibilitychange', () => { if (document.hidden && HEAR.now && !HEAR.now.over) HEAR.now.stop(HEAR.now.heard ? 'heard' : 'stopped'); });
const hearMaker = () => window.SpeechRecognition || window.webkitSpeechRecognition;
function hearStart(o) {
  const S = hearMaker(); if (!S) { o.end('none'); return null; }
  const me = { live: false, heard: false, over: false, tries: 0, r: null, t: 0 }, was = HEAR.now; HEAR.now = me;
  const end = (why) => { if (me.over) return; me.over = true; clearTimeout(me.t); if (me.gone) { const g = me.gone; me.gone = null; g(); } o.end(why); };
  const soon = (ms, f) => { clearTimeout(me.t); me.t = setTimeout(() => { if (!me.over) f(); }, ms); };
  const shut = (why) => { try { me.r.abort(); } catch (e) { } end(why); }; // it had its chance to finish by itself
  const begin = () => {
    if (me.over) return; let r; try { r = new S(); } catch (e) { return end('none'); }
    me.r = r; me.tries++; r.lang = 'en-GB'; r.interimResults = !!o.live; let no = '';
    r.onstart = () => { if (me.over || me.r !== r) return; me.live = true; if (o.on) o.on(); soon(HEAR.hush, () => { me.stop(me.heard ? 'heard' : 'quiet'); }); };
    r.onresult = (e) => { if (me.over || me.r !== r) return; me.heard = true; o.words(e); if (!me.over && !me.asked) soon(HEAR.hush, () => me.stop('heard')); };
    r.onerror = (e) => { no = e.error || 'broken'; if (no === 'no-speech' || no === 'aborted') return; end(no === 'not-allowed' || no === 'service-not-allowed' ? 'blocked' : no === 'audio-capture' ? 'nomic' : 'broken'); };
    r.onend = () => { r.done = true; if (me.gone && me.r === r) { const g = me.gone; me.gone = null; g(); } if (me.over || me.r !== r) return; if (me.asked) return end(me.asked); if (me.heard) return end('heard'); if (no === 'aborted' && me.tries < 3) return void setTimeout(begin, 250); end(no === 'aborted' ? 'broken' : 'quiet'); };
    soon(HEAR.start, () => { if (o.wait) o.wait(); }); // the browser may be asking to allow it, so this only says so
    try { r.start(); } catch (e) { if (me.tries < 3) setTimeout(begin, 250); else end('broken'); }
  };
  // Asked to stop: what was said last still arrives, then it ends. If the browser never says so, it is ended anyway.
  me.stop = (why) => { if (me.over) return; me.asked = why || 'stopped'; if (!me.r) return end(me.asked); try { me.r.stop(); } catch (e) { } soon(HEAR.close, () => shut(me.asked)); };
  me.drop = () => { if (me.over) return; me.over = true; clearTimeout(me.t); if (me.r) try { me.r.abort(); me.r.stop(); } catch (e) { } if (HEAR.now === me && !me.r) HEAR.now = null; };
  if (was && was.r && !was.r.done) { let went = false; const next = () => { if (went) return; went = true; was.gone = null; begin(); }; was.gone = next; if (!was.over) was.stop(); try { was.r.abort(); } catch (e) { } setTimeout(next, 500); } else begin();
  return me;
}
