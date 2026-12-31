// Mess · remotepad.js · The phone's half of the remote (remote.html, opened by the QR code on the laptop: js/remote.js). It draws the buttons the laptop
// asks for and says which one was pressed. It knows nothing about the cards. A press is sent again until the laptop answers with new buttons, and it
// carries the number of the buttons it was for, so the laptop drops one that comes late. Everything that arrives is checked and shown as plain text.
(function () {
  var $ = function (i) { return document.getElementById(i); }, code = location.hash.slice(1), ws = null, pad = null, tries = 0, busy = null, rest = 0, dead = false, lock = null, heard = 0;
  var KEYS = /^(flip|[1-4]|undo|more|shut|start)$/, say = function (t) { if ($('rps').textContent !== t) $('rps').textContent = t; };
  function off(t) { $('rp').classList.add('off'); say(t); stop(); }
  function stop() { if (busy) clearInterval(busy.i); busy = null; }
  function btn(b) { var e = document.createElement('button'); e.type = 'button'; e.dataset.k = b[0]; e.textContent = b[1]; return e; }
  var good = function (b) { return Array.isArray(b) && KEYS.test(b[0]) && typeof b[1] === 'string' && b[1].length < 40; };
  // The laptop's colours, never at the cost of reading: words that would be hard to see on their box are drawn in black or white, whichever is clearer.
  function lum(c) { var v = [1, 3, 5].map(function (i) { var x = parseInt(c.substr(i, 2), 16) / 255; return x <= .04045 ? x / 12.92 : Math.pow((x + .055) / 1.055, 2.4); }); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; }
  function gap(a, b) { a = lum(a); b = lum(b); return (Math.max(a, b) + .05) / (Math.min(a, b) + .05); }
  function clear(t, bg) { return t && gap(t, bg) >= 4.5 ? t : gap('#ffffff', bg) > gap('#1a1a1a', bg) ? '#ffffff' : '#1a1a1a'; }
  function paint(l) {
    var ok = function (i) { return Array.isArray(l) && typeof l[i] === 'string' && /^#[0-9a-f]{6}$/i.test(l[i]) ? l[i] : ''; }, bg = ok(0) || '#ffffff', soft = ok(2) || bg, acc = ok(3) || '#ffd76a', put = function (k, v) { document.documentElement.style.setProperty(k, v); };
    put('--surface', bg); put('--text', clear(ok(1), bg)); put('--tint2', soft); put('--ontint', clear(ok(1), soft)); put('--acc', acc); put('--onacc', clear(ok(4), acc)); var t = document.querySelector('meta[name=theme-color]'); if (t) t.content = bg;
  }
  function draw(m) {
    if (typeof m.at !== 'number') return; var fresh = !pad || pad.at !== m.at || $('rp').classList.contains('off'); pad = m; stop(); if (!fresh) return; $('rp').classList.remove('off'); say(typeof m.say === 'string' ? m.say.slice(0, 80) : '');
    paint(m.look); wake();
    var l = (good(m.main) ? [m.main] : (Array.isArray(m.pad) ? m.pad : []).filter(good).slice(0, 6)), box = $('rpb'); box.className = l.length < 2 ? 'one' : ''; box.textContent = ''; l.forEach(function (b) { box.appendChild(btn(b)); }); $('rpu').hidden = !m.undo; $('rpu').dataset.k = 'undo'; rest = performance.now() + 260; // a double tap doesn't spill onto the next buttons
  }
  function press(k, el) {
    if (!pad || busy || performance.now() < rest || !ws || ws.readyState !== 1) return; var at = pad.at, n = 0; el.classList.add('hit'); setTimeout(function () { el.classList.remove('hit'); }, 140); if (navigator.vibrate) try { navigator.vibrate(12); } catch (e) { }
    var go = function () { if (++n > 5) { stop(); say('That one didn’t get through. Try again.'); return; } ws && ws.readyState === 1 && ws.send(JSON.stringify({ t: 'k', k: k, at: at })); }; busy = { i: setInterval(go, 700) }; go(); wake();
  }
  document.addEventListener('click', function (e) { var b = e.target.closest('button[data-k]'); if (b) press(b.dataset.k, b); });
  function wake() { if (lock || !navigator.wakeLock) return; lock = 1; navigator.wakeLock.request('screen').then(function (l) { lock = l; l.addEventListener('release', function () { lock = null; }); }, function () { lock = null; }); }
  function open() {
    if (dead || ws && ws.readyState < 2) return; var w; try { w = ws = new WebSocket(location.origin.replace(/^http/, 'ws') + '/api/remote?as=phone&c=' + code); } catch (e) { return off('This browser can’t link up. Try Chrome or Safari.'); }
    w.onmessage = function (e) { heard = Date.now(); if (w !== ws || e.data === 'o') return; var m = null; try { m = JSON.parse(e.data); } catch (x) { } if (!m || typeof m !== 'object') return; tries = 0; if (m.t === 'pad') draw(m); else if (m.t === 'in') say('Linked.'); else if (m.t === 'wait' || m.t === 'out') { pad = null; off('Waiting for your laptop. Keep the cards open there.'); } };
    w.onclose = function (e) { if (w !== ws) return; ws = null; if (e.code === 4000) { dead = true; return off('Let go after half an hour. Scan the code again to carry on.'); } if (e.code === 4001) { dead = true; return off('Another phone took over.'); } off(++tries > 40 ? 'Can’t reach your laptop. Scan the code again.' : 'Lost the laptop. Reconnecting by itself…'); if (tries <= 40) setTimeout(open, Math.min(15000, 400 * Math.pow(2, tries))); };
  }
  // After the screen has been off a line can look open and be dead, so one that doesn't answer is dropped and made again.
  function check() { var w = ws, at = Date.now(); if (!w || w.readyState !== 1) return; w.send('p'); setTimeout(function () { if (ws === w && heard < at) { ws = null; try { w.close(); } catch (e) { } off('Lost the laptop. Reconnecting by itself…'); open(); } }, 4000); }
  setInterval(function () { if (document.visibilityState === 'visible') check(); }, 25000); addEventListener('online', function () { tries = 0; open(); check(); });
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') { tries = 0; open(); check(); wake(); } }); addEventListener('hashchange', function () { location.reload(); });
  if (!/^[\w-]{22}$/.test(code)) off('Open your flashcards on a laptop, press the phone symbol, and scan the code it shows.'); else open();
})();
