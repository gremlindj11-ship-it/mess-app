// © 2026 Sofia Vidal. All rights reserved. Not covered by the AGPL: see GAMES-LICENSE.md.
// Mess · game/feel.js · The feel kit: the small set of moves every Mess game shares. Plain canvas and DOM, no library.
// Loaded only when a game opens (practice.js gameLoad). Tweens with easing, squash, a short freeze on a hit, a 2-3 px shake,
// small particles, a forgiving snap for drops, and sounds made in code (off until the student turns them on).
// One clock runs all of it, so a freeze stops everything at once, and "reduce motion" turns every move into a cut.
(function (G) {
  var ease = {
    lin: function (t) { return t; },
    out: function (t) { return 1 - Math.pow(1 - t, 3); },
    in: function (t) { return t * t * t; },
    inOut: function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; },
    back: function (t) { var c = 1.70158; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); },
    spring: function (t) { return t === 0 || t === 1 ? t : Math.pow(2, -9 * t) * Math.sin((t * 8 - .75) * 2.0944) + 1; }
  };
  function Feel(opts) {
    opts = opts || {};
    this.reduce = !!opts.reduce; this.t = 0; this.hold = 0; this.tw = []; this.parts = []; this.sh = { ms: 0, of: 0, px: 0 }; this.later = [];
  }
  // Move numbers on an object: feel.to(ticket, {y: 40}, 260, 'back').then(fn)
  Feel.prototype.to = function (o, props, ms, e, delay) {
    var tw = { o: o, p: props, from: null, ms: this.reduce ? 0 : ms, e: ease[e || 'out'], at: this.t + (this.reduce ? 0 : (delay || 0)), cb: null };
    for (var i = this.tw.length - 1; i >= 0; i--) { var x = this.tw[i]; if (x.o === o) for (var k in props) delete x.p[k]; } // the newest move wins a property
    this.tw.push(tw); return { then: function (f) { tw.cb = f; } };
  };
  Feel.prototype.wait = function (ms, f) { this.later.push({ at: this.t + (this.reduce ? Math.min(ms, 60) : ms), f: f }); };
  Feel.prototype.freeze = function (ms) { if (!this.reduce) this.hold = Math.max(this.hold, ms); };   // ~80 ms on a hit
  Feel.prototype.shake = function (px, ms) { if (!this.reduce) this.sh = { ms: ms, of: ms, px: px }; };
  Feel.prototype.burst = function (x, y, n, cols, sp) {
    if (this.reduce) return;
    for (var i = 0; i < n; i++) { var a = Math.random() * 6.283, v = (sp || 90) * (.4 + Math.random() * .8); this.parts.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 40, life: 0, of: 380 + Math.random() * 260, s: 2 + (Math.random() * 2 | 0), c: cols[i % cols.length] }); }
  };
  Feel.prototype.clear = function () { this.tw.length = 0; this.later.length = 0; this.parts.length = 0; this.hold = 0; this.sh.ms = 0; }; // a new round starts clean: nothing left over can move it
  Feel.prototype.busy = function () { return this.tw.length > 0 || this.later.length > 0 || this.hold > 0; };
  Feel.prototype.step = function (dt) {
    if (this.hold > 0) { this.hold -= dt; return; }
    this.t += dt; var i, k;
    for (i = 0; i < this.tw.length; i++) {
      var w = this.tw[i]; if (this.t < w.at) continue;
      if (!w.from) { w.from = {}; for (k in w.p) w.from[k] = w.o[k]; }
      var u = w.ms ? Math.min(1, (this.t - w.at) / w.ms) : 1, v = w.e(u);
      for (k in w.p) w.o[k] = w.from[k] + (w.p[k] - w.from[k]) * v;
      if (u >= 1) { this.tw.splice(i--, 1); if (w.cb) w.cb(); }
    }
    for (i = 0; i < this.later.length; i++) if (this.t >= this.later[i].at) { var l = this.later.splice(i--, 1)[0]; l.f(); }
    for (i = 0; i < this.parts.length; i++) { var p = this.parts[i]; p.life += dt; if (p.life >= p.of) { this.parts.splice(i--, 1); continue; } p.vy += 520 * dt / 1000; p.x += p.vx * dt / 1000; p.y += p.vy * dt / 1000; }
    if (this.sh.ms > 0) this.sh.ms -= dt;
  };
  Feel.prototype.offset = function () { if (this.sh.ms <= 0) return [0, 0]; var k = this.sh.px * this.sh.ms / this.sh.of; return [Math.round((Math.random() * 2 - 1) * k), Math.round((Math.random() * 2 - 1) * k)]; };
  Feel.prototype.drawParts = function (c) { for (var i = 0; i < this.parts.length; i++) { var p = this.parts[i]; c.globalAlpha = 1 - p.life / p.of; c.fillStyle = p.c; c.fillRect(Math.round(p.x), Math.round(p.y), p.s, p.s); } c.globalAlpha = 1; };
  // "Close enough" for a drop: the nearest target within reach wins, so a thumb does not need to be exact.
  Feel.snap = function (x, y, targets, reach) { var best = null, bd = (reach || 44) * (reach || 44); targets.forEach(function (t) { var d = (t.x - x) * (t.x - x) + (t.y - y) * (t.y - y); if (d <= bd) { bd = d; best = t; } }); return best; };
  Feel.ease = ease;

  // Sounds made in code (no files). Off until the player turns them on.
  function Sfx() { this.on = false; this.ac = null; }
  Sfx.prototype.set = function (on) { this.on = on; if (on && !this.ac) { var A = G.AudioContext || G.webkitAudioContext; if (A) this.ac = new A(); } if (on && this.ac && (this.asleep || this.ac.state === 'suspended')) { this.asleep = false; this.ac.resume(); } };
  Sfx.prototype.rest = function () { if (this.ac && this.ac.state !== 'closed') { this.asleep = true; this.ac.suspend(); } }; // set() wakes it, even straight after: falling asleep takes a moment, and until then it still says it is running
  Sfx.prototype.tone = function (f, ms, type, vol, slide, at) {
    if (!this.on || !this.ac) return; var a = this.ac, t = a.currentTime + (at || 0) / 1000, o = a.createOscillator(), g = a.createGain();
    o.type = type || 'sine'; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, f * slide), t + ms / 1000);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol || .12, t + .006); g.gain.exponentialRampToValueAtTime(.0005, t + ms / 1000);
    o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + ms / 1000 + .02);
  };
  Sfx.prototype.noise = function (ms, vol, at) {
    if (!this.on || !this.ac) return; var a = this.ac, n = Math.floor(a.sampleRate * ms / 1000), b = a.createBuffer(1, n, a.sampleRate), d = b.getChannelData(0);
    for (var i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2);
    var s = a.createBufferSource(), g = a.createGain(); s.buffer = b; g.gain.value = vol || .15; s.connect(g); g.connect(a.destination); s.start(a.currentTime + (at || 0) / 1000);
  };
  Sfx.prototype.play = function (name) {
    if (name === 'tap') this.tone(520, 45, 'triangle', .06);
    else if (name === 'slide') this.noise(140, .05);
    else if (name === 'stamp') { this.tone(150, 130, 'sine', .3, .4); this.noise(70, .22); this.tone(880, 160, 'triangle', .07, 1, 90); this.tone(1320, 220, 'triangle', .06, 1, 170); }
    else if (name === 'later') { this.tone(392, 120, 'sine', .08); this.tone(330, 180, 'sine', .07, 1, 110); }
    else if (name === 'done') { var s = this; [523, 659, 784, 1047].forEach(function (f, i) { s.tone(f, 260, 'triangle', .09, 1, i * 95); }); }
  };
  G.Feel = Feel; G.Sfx = Sfx;
})(window);
