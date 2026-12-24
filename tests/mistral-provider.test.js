// Mistral is the stand-in checker: the tool knows it, needs its own key, and the workflow passes that key and the provider through.
// No network: the tool stops at the missing-key message before any request is sent.
const { spawnSync } = require('node:child_process');
const { readFileSync } = require('node:fs');

const env = { ...process.env }; delete env.MISTRAL_API_KEY; delete env.GEMINI_API_KEY;
const r = spawnSync(process.execPath, ['tools/ai-factcheck.mjs', 'content/open/heart-failure', '--provider', 'mistral'], { cwd: process.cwd(), encoding: 'utf8', env });
if (r.status !== 2 || !r.stdout.includes('--provider mistral, with MISTRAL_API_KEY')) throw new Error('ai-factcheck ran with no Mistral key, or its usage line does not name Mistral: ' + r.stdout + r.stderr);

const src = readFileSync('tools/ai-factcheck.mjs', 'utf8');
if (!src.includes("MISTRAL ? 'https://api.mistral.ai/v1'")) throw new Error('ai-factcheck does not send Mistral requests to the Mistral API');
if (!/MISTRAL \? 'mistral'/.test(src)) throw new Error("Mistral's check file is not named mistral, so it would be mistaken for another checker");

const wf = readFileSync('.github/workflows/gemini-factcheck.yml', 'utf8');
if (!wf.includes('MISTRAL_API_KEY: ${{ secrets.MISTRAL_KEY }}')) throw new Error('the workflow does not pass the MISTRAL_KEY secret');
if (!wf.includes('mistral) P=mistral;;')) throw new Error('the workflow turns provider mistral into gemini');
console.log('Mistral stand-in provider wiring passed');
