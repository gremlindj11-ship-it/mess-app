// Asks BrowserStack which phones a build used: node tests/iphone/ran.mjs <build name>. Fails unless every session was on an
// iPhone and none failed. Prints the device, the test and why it failed; never the keys, the session links or the video.
const name = process.argv[2], { BROWSERSTACK_USERNAME: u, BROWSERSTACK_ACCESS_KEY: k } = process.env;
if (!name || !u || !k) { console.log('Needs a build name and the two BrowserStack keys.'); process.exit(1); }
const get = async (p) => { const r = await fetch('https://api.browserstack.com/automate/' + p, { headers: { authorization: 'Basic ' + Buffer.from(u + ':' + k).toString('base64') }, signal: AbortSignal.timeout(20000) }); if (!r.ok) throw new Error('BrowserStack answered ' + r.status); return r.json(); };
try {
  const build = (await get('builds.json?limit=20')).map(b => b.automation_build).find(b => b.name.startsWith(name));
  if (!build) throw new Error('BrowserStack has no build called ' + name + ', so no phone was used');
  const all = (await get('builds/' + build.hashed_id + '/sessions.json?limit=100')).map(s => s.automation_session);
  for (const s of all) console.log([s.device || s.os, s.os_version, s.status, s.name, s.status === 'failed' ? String(s.reason).replace(/\s+/g, ' ').slice(0, 300) : ''].filter(Boolean).join(' | '));
  if (!all.length || all.some(s => !/iPhone/.test(s.device || '') || s.status === 'failed')) throw new Error('Not every journey passed on a real iPhone');
} catch (e) { console.log('::error::' + e.message); process.exit(1); }
