// An Azure deployment as a reader (Sofia's student credit, 8 Dec 2026): --provider azure sends to the Target URI in
// AZURE_AI_ENDPOINT with the api-key header, asks the deployment named "deepseek", reads JSON wrapped in a sentence, and saves the
// read under the model's family (storycheck.deepseek.csv). A base endpoint gets /chat/completions added.
const { spawnSync } = require('node:child_process');
const { mkdtempSync, cpSync, rmSync, existsSync, readFileSync } = require('node:fs');
const path = require('node:path'), os = require('node:os');
const { pathToFileURL } = require('node:url');
const fake = pathToFileURL(path.resolve('tests/fake-azure.mjs')).href, errs = [];
for (const ep of ['https://mess-checks.services.ai.azure.com/models/chat/completions?api-version=2024-05-01-preview', 'https://mess-checks.services.ai.azure.com/models']) {
  const tmp = mkdtempSync(path.join(os.tmpdir(), 'mess-az-')), dir = path.join(tmp, 'sarcoidosis'), log = path.join(tmp, 'log.txt');
  cpSync('content/open/sarcoidosis', dir, { recursive: true });
  const r = spawnSync(process.execPath, ['--import', fake, 'tools/ai-factcheck.mjs', dir, '--story', '--provider', 'azure'],
    { encoding: 'utf8', env: { ...process.env, AZURE_AI_KEY: 'test', AZURE_AI_ENDPOINT: ep, FAKE_LOG: log }, timeout: 60000 });
  const out = r.stdout + r.stderr, calls = existsSync(log) ? readFileSync(log, 'utf8').trim().split('\n').map(l => JSON.parse(l)) : [];
  if (ep.includes('chat/completions')) {
    if (r.status !== 0 || !existsSync(path.join(dir, 'storycheck.deepseek.csv'))) errs.push('the Azure read was not saved as deepseek:\n' + out.slice(-600));
    if (!calls.length || calls.some(c => c.url !== ep || c.key !== 'test' || c.model !== 'deepseek')) errs.push('a request did not go to the Target URI with the key and the deepseek deployment: ' + JSON.stringify(calls[0]));
  } else if (!calls.length || calls.some(c => c.url !== ep + '/chat/completions')) errs.push('a base endpoint did not get /chat/completions added: ' + JSON.stringify(calls[0]));
  rmSync(tmp, { recursive: true, force: true });
}
if (errs.length) { console.log(errs.join('\n\n')); process.exit(1); }
console.log('✓ --provider azure asks the deepseek deployment at the Target URI and saves the read as deepseek');
