// What's new in Mess: ONE list. The front page's "What's new" panel is drawn from it (front-feats.js), and
// tests/features.test.js fails if an entry's in:[file, text] is not in the app, so nothing here can name something that isn't live.
// Each entry: name, one plain line, its pixel icon (PX), the day it went live, and where it lives in the code.
// Add a line here in the same PR that ships a feature. Words: plain, no exclamation marks, nothing "coming soon".
var FEATURES=[
 {name:'Exam mode',line:'Sit a timed paper at exam pace. Answers at the end, with where your time went.',px:'steps',live:'2026-12-22',in:['app/js/exam.js','Sit a paper'],test:'exam-mode'},
 {name:'How to learn each point',line:'Story points are marked: work it out, hook it on, or just remember. Starting with one story.',px:'steps',live:'2026-12-15',in:['app/js/story.js','function learnStrip'],test:'learn-tags'},
 {name:'Partner mode',line:'Practise an OSCE station on a real person. Hand them the phone and Mess becomes the examiner’s clipboard.',px:'chat',live:'2026-12-15',in:['app/js/partner.js','Partner mode'],test:'partner-mode'},
 {name:'Ask your pet about Mess',line:'Ask where the games are or how flashcards work, and your pet answers straight away.',px:'chat',live:'2026-12-15',in:['app/js/flow.js','where are the games'],test:'ask-howto'},
 {name:'Chart scan',line:'Golden Hour’s second level. A drug chart comes to the hatch: tap the slip and send it back, or sign it.',px:'pill',live:'2026-12-15',in:['app/js/game/chart.js','Chart scan'],test:'chart-scan'},
 {name:'The corridor',line:'One door for each game room that works, and how far each one is restored. In Games, with your favourites on Home.',px:'sofa',live:'2026-12-15',in:['app/js/tools.js','hospital corridor'],test:'corridor'},
 {name:'On call ward',line:'A pixel ward shift: beds to see, new admissions, and the phone going.',px:'phone',live:'2026-12-15',in:['app/js/oncall.js','New admission'],test:'on-call'},
 {name:'Suggest a fix',line:'Spot something off in a story, question, card or station? One tap opens an email to Mess about that exact item.',px:'file',live:'2026-12-15',in:['app/js/sugfix.js','Suggest a fix'],test:'suggest-fix'},
 {name:'Golden Hour',line:'The pharmacy by the sea. Sums rush drills drug calculations, the ones you miss come round again, and on a busy shift the sun is the clock.',px:'pill',live:'2026-12-14',in:['app/js/game/golden.js','ghScene'],test:'golden-hour'},
 {name:'Read aloud',line:'Stories read to you in a natural voice. It runs on your device.',px:'spk',live:'2026-12-12',in:['app/js/readaloud.js','rdBtn'],test:'read-aloud'},
 {name:'AI on this device',line:'An open AI that runs in your browser, offline once it’s downloaded. Opt in from Me.',px:'chip',live:'2026-12-12',in:['app/js/ondevice.js','OD_JOBS'],test:'on-device-ai'},
 {name:'Lecture filing',line:'Drop in a lecture and Mess suggests which topics it belongs to. You choose.',px:'file',live:'2026-12-12',in:['app/js/suggest.js','One of ours'],test:'topic-suggest'},
 {name:'Built-in AI',line:'Ask a question with nothing to set up. No key, no account.',px:'chat',live:'2026-12-09',in:['app/js/builtin.js','api/ask'],test:'built-in-ai'},
 {name:'Wrong answers teach',line:'Miss a question and Mess opens the step of the story it came from.',px:'steps',live:'2026-12-09',in:['app/js/story.js','Do this by itself'],test:'why-wrong'},
 {name:'Yours, on your device',line:'No account. Your work stays on this device and works with no signal.',px:'phone',live:'2026-11-27',in:['app/sw.js','caches'],test:'offline-state'},
 {name:'The Mess',line:'Mess opens in the doctors’ mess. Pick your pet on the night bus.',px:'sofa',live:'2026-12-10',in:['app/js/messintro.js','sofa'],test:'mess-intro'}
];
var PX={pill:'M8 18l10-10a5 5 0 0 1 7 7L15 25a5 5 0 0 1-7-7z M13 13l7 7',spk:'M4 12h6l8-6v20l-8-6H4z M22 11h2v10h-2z M26 8h2v16h-2z',chip:'M8 8h16v16H8z M4 12h4v2H4z M4 18h4v2H4z M24 12h4v2h-4z M24 18h4v2h-4z M12 4h2v4h-2z M18 4h2v4h-2z M12 24h2v4h-2z M18 24h2v4h-2z',file:'M8 4h12l4 4v20H8z M12 14h8v2h-8z M12 18h8v2h-8z',chat:'M4 6h24v14H14l-6 6v-6H4z',steps:'M4 22h6v6H4z M12 16h6v12h-6z M20 8h6v20h-6z',phone:'M10 3h12v26H10z M14 24h4v2h-4z',sofa:'M6 10h20v8H6z M2 14h4v10H2z M26 14h4v10h-4z M6 18h20v6H6z'};
