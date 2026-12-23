// tools/trace.mjs (content pipeline v3, step 2): every served story line traces to an agreed row, or to Mess's own words that
// both checker seats confirmed as served. A changed word anywhere in a served story is caught.
const { join } = require('node:path');
const { readFileSync, existsSync } = require('node:fs');
const vm = require('node:vm');
const root = process.cwd();
(async () => {
  const T = await import('file://' + join(root, 'tools', 'trace.mjs'));
  const load = (f, n) => { const c = {}; vm.runInNewContext(readFileSync(join(root, f), 'utf8').replace(new RegExp(`^(const|let|var)\\s+${n}\\b`, 'm'), `this.${n}`) + `;this.${n}=${n}`, c); return c[n]; };
  const evidence = load('app/assets/evidence.js', 'EVIDENCE'), base = load('app/assets/stories.js', 'STORIES');
  const ok = T.trace({ stories: base, evidence }); if (ok.bad.length) throw new Error('served stories do not trace:\n' + ok.bad.slice(0, 5).join('\n'));
  if (!existsSync(join(root, 'content', 'open', 'trace.csv')) || readFileSync(join(root, 'content', 'open', 'trace.csv'), 'utf8') !== T.render(ok.lines)) throw new Error('content/open/trace.csv is out of date: run node tools/trace.mjs');
  const copy = () => JSON.parse(JSON.stringify(base)), name = Object.keys(base).find(t => base[t].steps.some(s => s.bridge) && base[t].steps.some(s => (s.pts || []).some(p => typeof p === 'string')));
  const expect = (s, what) => { const r = T.trace({ stories: s, evidence }); if (!r.bad.length) throw new Error('not caught: ' + what); };
  // a word changed in a point given word for word
  let s = copy(), st = s[name].steps.find(x => (x.pts || []).some(p => typeof p === 'string')), i = st.pts.findIndex(p => typeof p === 'string'); st.pts[i] = st.pts[i].replace(/\b(\w{5,})\b/, 'often $1'); expect(s, 'a changed agreed row');
  // a changed linking line, big idea, remember line, table cell
  s = copy(); s[name].steps.find(x => x.bridge).bridge += ' Always.'; expect(s, 'a changed bridge');
  s = copy(); s[name].idea = s[name].idea.replace(/\.$/, ', usually.'); expect(s, 'a changed big idea');
  s = copy(); s[name].remember[0] += ' Never.'; expect(s, 'a changed remember line');
  const tn = Object.keys(base).find(t => base[t].steps.some(x => x.table)); if (tn) { s = copy(); const tb = s[tn].steps.find(x => x.table).table; tb.rows[0][1] = tb.rows[0][1] + ' or more'; expect(s, 'a changed table cell'); }
  const on = Object.keys(base).find(t => base[t].steps.some(x => (x.pts || []).some(p => p && typeof p === 'object'))); if (on) { s = copy(); const p = s[on].steps.find(x => (x.pts || []).some(p => p && typeof p === 'object')).pts.find(p => p && typeof p === 'object'); p.t = p.t.replace(/^(\w+)/, '$1 always'); expect(s, 'a changed short version'); }
  // a hook onto another topic's agreed row is followed there, and only there: a changed word, or a tag that names the wrong topic, is caught
  const tags = (t) => base[t].steps.flatMap((x, i) => (x.pts || []).map((p, j) => [i, j, p && p.learn])).filter(x => x[2] && x[2].hook && (x[2].at || []).some(a => a.n !== t)), hn = Object.keys(base).find(t => tags(t).length);
  if (hn) { const [i, j] = tags(hn)[0], L = (x) => x[hn].steps[i].pts[j].learn;
    s = copy(); L(s).hook = L(s).hook.replace(/\b(\w{5,})\b/, 'often $1'); expect(s, 'a changed hook onto another topic');
    s = copy(); L(s).at = [{ n: hn, row: 2 }]; expect(s, 'a hook whose tag names the wrong topic'); }
  // a story served with no story.json behind it
  s = copy(); s['Made-up topic'] = base[name]; expect(s, 'a story with no source folder');
  console.log(`Trace check works: ${ok.lines.length} served story lines traced; changed points, bridges, ideas, remember lines, table cells and short versions are caught`);
})().catch(e => { console.error(e.message); process.exit(1); });
