// Read-aloud recordings, step 1: the exact lines the app reads for every live story (rdLines in app/js/readaloud.js),
// taken from the app itself so the recordings match what the student sees, each with the words the voice is given (rdOut). Writes /tmp/voice-lines.json.
// Run: node tests/serve.mjs app 8815 & then NODE_PATH=$(npm root -g) node tests/voice/lines.cjs
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1280, height: 900 } });
  await p.goto((process.env.MESS_URL || 'http://localhost:8815') + '/index.html'); await p.waitForTimeout(500);
  const out = {}; await p.evaluate(() => readLoad());
  for (const n of await p.evaluate(() => Object.keys(STORY))) {
    out[n] = await p.evaluate(async (n) => { localStorage.clear(); db = FRESH(); db.setupDone = db.startDone = db.toured = db.openedTopic = true; save(); act.topicopen(n); await new Promise(r => setTimeout(r, 500)); const r = document.querySelector('.story'); return r ? rdLines(r).map(l => ({ t: l.t, k: rdKey(l.t), s: rdOut(l), h: /^H\d$/.test(l.el.tagName) })) : []; }, n);
  }
  require('fs').writeFileSync(process.env.OUT || '/tmp/voice-lines.json', JSON.stringify(out));
  console.log(Object.keys(out).length, 'stories,', Object.values(out).reduce((a, x) => a + x.length, 0), 'lines');
  await b.close();
})();
