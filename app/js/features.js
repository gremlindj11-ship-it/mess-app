// What's new in Mess: ONE list. The front page's "What's new" panel is drawn from it (front-feats.js), and
// tests/features.test.js fails if an entry's in:[file, text] is not in the app, so nothing here can name something that isn't live.
// Each entry: name, one plain line, its pixel icon (PX), the day it went live, and where it lives in the code.
// Add a line here in the same PR that ships a feature. Words: plain, no exclamation marks, nothing "coming soon".
var FEATURES=[
 {name:'The Pharmacy',line:'A pixel game room. Sums rush drills drug calculations, and the ones you miss come round again.',px:'pill',live:'2026-12-14',in:['app/js/game/pharmacy.js','pharmRoom']},
 {name:'Read aloud',line:'Stories read to you in a natural voice. It runs on your device.',px:'spk',live:'2026-12-12',in:['app/js/readaloud.js','rdBtn']},
 {name:'AI on this device',line:'An open AI that runs in your browser, offline once it’s downloaded. Opt in from Me.',px:'chip',live:'2026-12-12',in:['app/js/ondevice.js','OD_JOBS']},
 {name:'Lecture filing',line:'Drop in a lecture and Mess suggests which topics it belongs to. You choose.',px:'file',live:'2026-12-12',in:['app/js/suggest.js','One of ours']},
 {name:'Built-in AI',line:'Ask a question with nothing to set up. No key, no account.',px:'chat',live:'2026-12-09',in:['app/js/builtin.js','api/ask']},
 {name:'Wrong answers teach',line:'Miss a question and Mess opens the step of the story it came from.',px:'steps',live:'2026-12-09',in:['app/js/story.js','Do this by itself']},
 {name:'Yours, on your device',line:'No account. Your work stays on this device and works with no signal.',px:'phone',live:'2026-11-27',in:['app/sw.js','caches']},
 {name:'The Mess',line:'Mess opens in the doctors’ mess. Pick your pet from the sofa.',px:'sofa',live:'2026-12-10',in:['app/js/messintro.js','sofa']}
];
var PX={pill:'M8 18l10-10a5 5 0 0 1 7 7L15 25a5 5 0 0 1-7-7z M13 13l7 7',spk:'M4 12h6l8-6v20l-8-6H4z M22 11h2v10h-2z M26 8h2v16h-2z',chip:'M8 8h16v16H8z M4 12h4v2H4z M4 18h4v2H4z M24 12h4v2h-4z M24 18h4v2h-4z M12 4h2v4h-2z M18 4h2v4h-2z M12 24h2v4h-2z M18 24h2v4h-2z',file:'M8 4h12l4 4v20H8z M12 14h8v2h-8z M12 18h8v2h-8z',chat:'M4 6h24v14H14l-6 6v-6H4z',steps:'M4 22h6v6H4z M12 16h6v12h-6z M20 8h6v20h-6z',phone:'M10 3h12v26H10z M14 24h4v2h-4z',sofa:'M6 10h20v8H6z M2 14h4v10H2z M26 14h4v10h-4z M6 18h20v6H6z'};
