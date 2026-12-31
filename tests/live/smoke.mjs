// Is the live site up? (code-health 22, 21 Dec 2026.) Opens messmed.co.uk, Mess itself and Help on a pretend iPhone and fails on
// any page error, a page that comes up blank, a service worker the build forgot to stamp, or an API that doesn't answer.
// It types nothing, uses none of the built-in AI's daily allowance, sends no message (the APIs are only asked with GET, which they turn down),
// and isn't counted as a visitor. Run by .github/workflows/live.yml on the public copy; try it on a local copy with MESS_LIVE=http://localhost:8811 (no APIs there: add MESS_NO_API=1).
import { createRequire } from 'node:module'; const { chromium, devices } = createRequire(import.meta.url)('playwright');
const SITE = (process.env.MESS_LIVE || 'https://messmed.co.uk').replace(/\/$/, ''), errs = [];
const PAGES = [['the front page', '/', 'Mess'], ['Mess', '/app/', 'Mess'], ['Help', '/help', 'Backup']];
const b = await chromium.launch();
try {
  for (const [name, at, word] of PAGES) {
    const ctx = await b.newContext({ ...devices['iPhone 13'] }), p = await ctx.newPage(); await ctx.addInitScript(() => { try { localStorage.setItem('mess-site-no-count', '1'); } catch (e) { } });
    const own = (u) => u.startsWith(SITE); p.on('pageerror', e => errs.push(name + ': ' + e.message)); p.on('response', r => { if (own(r.url()) && r.status() >= 400 && /\.(js|css)(\?|$)/.test(r.url())) errs.push(name + ': ' + r.status() + ' for ' + r.url()); });
    try {
      const r = await p.goto(SITE + at, { waitUntil: 'load', timeout: 45000 }); await p.waitForTimeout(1500);
      if (!r || r.status() !== 200) errs.push(name + ' answered ' + (r && r.status()) + (r && r.status() === 403 ? ' (Cloudflare may be turning this runner away, so check it on a phone first)' : ''));
      else { const text = await p.evaluate(() => document.body.innerText); if (text.trim().length < 60 || !text.includes(word)) errs.push(name + ' came up blank or wrong: ' + text.slice(0, 80)); if (at === '/app/' && !(await p.evaluate(() => typeof render === 'function' && typeof db === 'object'))) errs.push('Mess did not start'); }
    } catch (e) { errs.push(name + ' did not open: ' + String(e.message).split('\n')[0]); }
    await ctx.close();
  }
  const get = async (at) => { const r = await fetch(SITE + at, { signal: AbortSignal.timeout(20000) }); return [r.status, await r.text()]; };
  if (!process.env.MESS_NO_API) {
    try { const [s, t] = await get('/app/sw.js'); if (s !== 200 || !/^const C='mess-/.test(t)) errs.push('sw.js answered ' + s); else if (/^const C='mess-dev'/.test(t)) errs.push('sw.js was not stamped by the build, so phones would keep old files'); } catch (e) { errs.push('sw.js: ' + e.message); }
    for (const a of ['/api/ask', '/api/contact']) try { const [s, t] = await get(a); if (s !== 405 || !/"method"/.test(t)) errs.push(a + ' should turn down a GET with 405, but answered ' + s); else if (a === '/api/ask') { const m = JSON.parse(t); if (Array.isArray(m.missing) && m.missing.length) errs.push("Mess's own AI " + (m.ready ? 'works but' : 'cannot answer:') + ' the live site has no ' + m.missing.join(', ')); if (Array.isArray(m.wrong) && m.wrong.length) errs.push("Mess's own AI: these keys on the live site are not the right ones: " + m.wrong.join(', ')); } } catch (e) { errs.push(a + ': ' + e.message); }
  }
} finally { await b.close(); }
console.log(errs.length ? 'NOT WELL\n' + errs.join('\n') : 'All well'); process.exit(errs.length ? 1 : 0);
