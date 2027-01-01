// Sofia's standing rules that a test can hold (29 Dec 2026: "rules need to be hard-coded"). No browser, so it also runs before every release.
// 1. Nothing Mess shows says or hints that a doctor, expert or any person checked it: every page, screen, pet line, story, question and draft.
//    "Not checked by a doctor" is true and passes.
// 2. Nobody is told which company is behind Mess's own free AI, except in Help's "Your data" section, which must name them.
//    A student's own key or own AI may be named.
// 3. No new kind of Durable Object. One added on 21 Dec 2026 stopped the live site updating (error 10067, wrangler.jsonc). Adding one
//    on purpose means freeing a place first, then changing CLASSES here in the same pull request.
// 4. With reduced motion asked for, nothing moves: the app stops every CSS animation, the site stops each one that loops, and every script
//    that draws frames asks first. In the games an animation plays once: only the two loops named in LOOPS may repeat.
// 5. Sofia's name is shown in three places only (30 Dec 2026: "dont use my name rly", "maybe on the why its free part"): Help's "Why it's free",
//    Help's "Your data", which must say who runs Mess, and the licences. Everywhere else it is Mess, or us.
// Each rule is first tried on made-up mistakes, so a rule that stops noticing fails too.
const { readdirSync, readFileSync, statSync } = require('fs'), { join } = require('path');
const root = join(__dirname, '..'), errs = [], read = (f) => readFileSync(join(root, f), 'utf8');
const LIBS = /\.min\.|\/(sql-asm|rough|fzstd|ts-fsrs|topic-vecs|pdf-lib|tf|kk|voice|webllm|pdffonts)\b/;
const walk = (d) => readdirSync(join(root, d)).flatMap(f => { const p = d === '.' ? f : d + '/' + f; return statSync(join(root, p)).isDirectory() ? (d === '.' || LIBS.test(p) ? [] : walk(p)) : /\.(js|mjs|html|txt|webmanifest)$/.test(f) && !LIBS.test(p) ? [p] : []; });
const files = [...walk('.'), ...walk('app'), ...walk('worker')], CONTENT = /^app\/assets\/(stories|drafts|items|cases|histories|notes|evidence|frozen-marks|topics)\.js$/;
if (files.length < 100) errs.push('only ' + files.length + ' files were read; expected 100 or more');

// ---- 1. nobody checked it
const WHO = "(?:doctors?|clinicians?|consultants?|medics?|physicians?|GPs?|surgeons?|pharmacists?|specialists?|professors?|experts?|professionals?|lecturers?|registrars?|humans?|people|person)";
const DID = '(?:(?:double-|fact-|re-?)?check(?:ed|s|ing)?|review(?:ed|s|ing)?|approv(?:ed|es|al)|verif(?:ied|ies)|vett?(?:ed|s)|sign(?:ed|s) off|endors(?:ed|es)|validat(?:ed|es)|proofread|accredited|certified|written)';
const IN = "[^.!?<>\\n;:]", CLAIM = new RegExp(`\\b${WHO}\\b${IN}{0,30}\\b${DID}\\b|\\b${DID}\\b${IN}{0,30}\\b(?:by|with|from)\\b${IN}{0,25}\\b${WHO}\\b|\\b(?:clinically|medically|doctor|clinician|consultant|expert|peer)[- ](?:check|review|approv|verif|vett|written)\\w*`, 'gi');
const NOT = /\b(no|not|never|nobody|without|until|yet|isn't|hasn't|haven't|aren't)\b/i, OURS = /\b(Mess|this (story|topic|page|card|question|answer|station)|these (facts|questions|cards|stories|notes)|statements?|facts?|content|stories|flashcards?|sources?|drafts?|wording)\b/i;
// The sentence round a match. In clinical text "a doctor checks your blood pressure" is medicine, so there only a sentence about Mess's own work counts.
const ALLOWED = ['consultant said always check thyroid', 'mess-key-check']; // the made-up student's own note in the sample; a line of code
function claims(text, clinical) { const out = []; for (const m of text.matchAll(CLAIM)) { const a = Math.max(...['.', '!', '?', '<', '>', '\n', ';'].map(c => text.lastIndexOf(c, m.index - 1))) + 1, tail = text.slice(m.index + m[0].length).search(/[.!?<>\n;]/), s = text.slice(a, tail < 0 ? undefined : m.index + m[0].length + tail).trim(); if (NOT.test(s) || ALLOWED.some(x => s.includes(x)) || clinical && !OURS.test(s)) continue; out.push(s.slice(0, 160)); } return out; }
for (const s of ['Checked by a doctor.', 'Every story is reviewed by UK clinicians', 'Doctors have checked these facts', 'Clinically reviewed', 'Written with a consultant', 'Our expert-reviewed questions', 'Signed off by a registrar', '<b>Doctor approved</b>']) if (!claims(s, false).length) errs.push('rule 1 no longer notices: ' + s);
for (const s of ['These statements were checked by a doctor', 'Stories are approved by GPs']) if (!claims(s, true).length) errs.push('rule 1 no longer notices, in a story: ' + s);
for (const s of ['Not checked by a doctor.', 'No doctor has checked it.', 'Each fact is checked against its source by two AI models.']) if (claims(s, false).length) errs.push('rule 1 wrongly stops: ' + s);
for (const f of files) for (const s of claims(read(f), CONTENT.test(f))) errs.push(`${f} says or hints that a person checked it: "${s}"`);

// ---- 2. whose AI it is
const FIRM = /\b(OpenAI|ChatGPT|GPT-?\w*|Gemini|Google|Groq|Grok|Mistral|Llama|Qwen|Kimi|Anthropic|Claude|DeepSeek|OpenRouter|Cloudflare|Meta AI)\b/, FREE = /\b(Mess's (own |built-in |free )*AI|free AI|built-in AI|Mess's (own )?free)\b/i;
// Words a person can read: page text, or the quoted strings of a script (comments left out).
const said = (f, t) => f.endsWith('.html') ? t.replace(/<!--[\s\S]*?-->|<(script|style)[\s\S]*?<\/\1>/g, '').replace(/<\/(p|li|h\d|div|summary)>/g, '\n').replace(/<[^>]+>/g, '') : t.split('\n').filter(l => !/^\s*(\/\/|\*|\/\*)/.test(l)).map(l => l.replace(/\s\/\/ .*$|\/\*.*?\*\//g, '')).join('\n');
const named = (t) => t.split(/[.!?;\n]/).filter(s => FREE.test(s) && FIRM.test(s) && !/\b(your own|own key|a key|free \w+ key|your key)\b/i.test(s)).map(s => s.trim().slice(0, 160));
for (const s of ["Mess's free AI is powered by Groq", 'Ask our free AI, which runs on Llama']) if (!named(s).length) errs.push('rule 2 no longer notices: ' + s);
if (named("Built-in AI answers: add your own key (Gemini, Groq or OpenRouter)").length) errs.push("rule 2 wrongly stops a student's own key");
const help = read('help.html'), data = (help.match(/<section id="privacy">[\s\S]*?<\/section>/) || [''])[0];
if (!/Groq/.test(data) || !/Cloudflare/.test(data)) errs.push('Help\'s "Your data" section must name the companies behind Mess\'s free AI');
for (const f of files.filter(f => !/^worker\//.test(f) && !CONTENT.test(f))) for (const s of named(said(f, f === 'help.html' ? help.replace(data, '') : read(f)))) errs.push(`${f} names the company behind Mess's free AI: "${s}"`);
const own = said('x.js', read('app/js/builtin.js')).replace(/https:\/\/challenges\.cloudflare\.com\S*/g, ''), slip = own.match(/['"`>][^'"`<>\n]*\b(Groq|Llama|Workers AI|Cloudflare)\b[^'"`<>\n]*/);
if (slip) errs.push('app/js/builtin.js (Mess\'s free AI) shows a company name: ' + slip[0].slice(0, 120));

// ---- 5. her name. Search words nobody sees, the names Mess takes out of text, and other people's papers are left alone.
const NAME = /\bSofia\b/, KEPT = [/<details class="hsec" id="free">[\s\S]*?<\/details>/, /<b>Who runs Mess:<\/b> Sofia Vidal\./, /© 2026 Sofia Vidal\. All rights reserved\./g];
const bare = (f, t) => { t = KEPT.reduce((x, k) => x.replace(k, ''), t); return said(f, t).split('\n').filter(l => NAME.test(l.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s\/\/ .*$/, ''))); };
if (!bare('x.js', "const a = '<b>Can Sofia, who makes Mess, count what gets used?</b>';").length || !bare('x.html', '<a href="mailto:x">Message Sofia</a>').length) errs.push('rule 5 no longer notices her name');
for (const f of files.filter(f => !/^worker\//.test(f) && !CONTENT.test(f) && !['app/js/who.js', 'third-party-licences.txt', 'app/js/review.js' /* only someone Sofia invited ever sees it */].includes(f))) for (const l of bare(f, read(f))) errs.push(f + " shows Sofia's name: " + l.trim().slice(0, 160));
if (!/Who runs Mess:<\/b> Sofia Vidal/.test(help)) errs.push('Help no longer says who runs Mess');

// ---- 3. no new Durable Object
const CLASSES = ['AskGate'];
const wrangler = (t) => { const o = JSON.parse(t.replace(/"(?:\\.|[^"\\])*"|\/\/.*$|\/\*[\s\S]*?\*\//gm, m => m[0] === '"' ? m : '').replace(/,(\s*[}\]])/g, '$1')), all = [o, ...Object.values(o.env || {})]; return [...new Set(all.flatMap(e => [...((e.durable_objects || {}).bindings || []).map(b => b.class_name), ...(e.migrations || []).flatMap(m => [...(m.new_sqlite_classes || []), ...(m.new_classes || [])])]))].sort(); };
if (wrangler('{ "migrations": [{ "tag": "v2", "new_sqlite_classes": ["Locker"] }] } // x').join() !== 'Locker') errs.push('rule 3 no longer notices a new class');
const got = wrangler(read('wrangler.jsonc')); if (got.join() !== CLASSES.join()) errs.push(`wrangler.jsonc has Durable Object classes ${got.join(', ') || 'none'}; expected ${CLASSES.join(', ')}. A new one can stop the live site updating: read rule 3 above first`);

// ---- 4. nothing moves for someone who asked for that, and game animations play once
const css = (t) => t.replace(/\/\*[\s\S]*?\*\//g, ''), LOOPS = ['.gmug .st', '.scnmore.on'];
// Every looping rule as [selector, the @media it sits in], by walking the braces.
const loops = (t) => { const out = [], st = []; let at = 0; t = css(t); for (let i = 0; i < t.length; i++) { if (t[i] === '{') { st.push(t.slice(at, i).trim()); at = i + 1; } else if (t[i] === '}') { const sel = st.pop() || '', body = t.slice(at, i); if (/animation[^;]*\binfinite\b/.test(body)) out.push([sel, st.join(' ')]); at = i + 1; } else if (t[i] === ';' && !st.length) at = i + 1; } return out; };
const stops = (t) => [...css(t).matchAll(/@media\s*\(prefers-reduced-motion:\s*reduce\)\s*\{((?:[^{}]*\{[^{}]*\})*)/g)].flatMap(m => [...m[1].matchAll(/([^{}]*)\{([^{}]*)\}/g)]).filter(m => /animation:none/.test(m[2])).flatMap(m => m[1].split(',').map(x => x.trim()));
const moving = (t) => { const no = stops(t); return loops(t).filter(([sel, on]) => !/no-preference/.test(on) && !sel.split(',').every(x => no.includes(x.trim()))).map(x => x[0]); };
if (moving('.a{animation:x 1s infinite}@media (prefers-reduced-motion:reduce){.b{animation:none}}').join() !== '.a' || moving('.a{animation:x 1s infinite}@media (prefers-reduced-motion:reduce){.a,.b{animation:none!important}}@media (prefers-reduced-motion:no-preference){.c{animation:x 1s infinite}}').length) errs.push('rule 4 no longer tells a loop that stops from one that does not');
if (!/@media \(prefers-reduced-motion:reduce\)\{\*,::before,::after\{animation:none!important/.test(read('app/styles.css'))) errs.push('app/styles.css no longer stops every animation for someone who asked for reduced motion');
for (const x of moving(read('site.css'))) errs.push('site.css: this never stops with reduced motion: ' + x);
for (const f of readdirSync(join(root, 'app/js/game')).filter(f => f.endsWith('.css'))) for (const [x] of loops(read('app/js/game/' + f))) if (!LOOPS.includes(x)) errs.push(`app/js/game/${f}: ${x} repeats for ever; a game animation plays once`);
const FRAMES = /requestAnimationFrame|\.animate\(/, ASKS = /prefers-reduced-motion|petStill|[a-z]{2}Still\(|\bstill\b/;
for (const f of files.filter(f => /^app\/js\/(game\/|oncall)/.test(f))) { const t = read(f); if (FRAMES.test(t) && !ASKS.test(t)) errs.push(f + ' draws moving pictures and never asks about reduced motion'); }

if (errs.length) { console.error('house-rules FAILED:\n- ' + errs.join('\n- ')); process.exit(1); }
console.log(`house-rules passed (${files.length} files)`);
