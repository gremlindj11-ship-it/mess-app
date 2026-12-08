# MAP: what is where in Mess

Start here instead of searching the repo. One line per folder or file: what it is and when to open it.
**Too big to read whole** is marked ⚠: query it instead (`node tools/peek.mjs`, or search for one name and read those lines).

## Rules and how to work
- `CLAUDE.md`, `AGENTS.md`: short. Point to the feature teardown skill (`.agents/skills/feature-teardown/SKILL.md`), which every app or website feature follows.
- `DESIGN.md`: how Mess looks and behaves (buttons, links, the ? panel). Open before any UI change.
- `SECURITY.md`: what stays on the device, what the app may load. Open before anything that touches data, scripts or the network.
- `PACKS.md`: the pack format. `CONTENT-LICENSE.md`: the licence of Mess's own content. `README.md`: for people, not tasks.
- `AI-HANDOFF.md`: an older long handoff. Mostly history; prefer this map.

## The app (`app/`): plain scripts, no build step, one shared global scope
- `app/index.html`: loads every script in order. `app/404.html` **must stay an exact copy** (it opens addresses like `/app/topic-copd`).
- `app/sw.js`: the offline cache. **Never bump line 1 by hand (since 27 Nov 2026): it stays `const C='mess-dev';` in the repo, and Cloudflare's build (`wrangler.jsonc` "build") runs `tools/stamp-cache.mjs`, which writes a name made from the contents of `app/`.** `tests/cache-version.test.js` fails if line 1 isn't the placeholder, if the stamp would not change when `app/` does, or if `app/404.html` is not a copy of `app/index.html`. Running wrangler locally stamps your copy too: put line 1 back before committing.
- `app/styles.css`: all styles. Search for the class you need.
- `app/data.js` (50 KB): themes, glossary, OSCE stations, the Links page rows. Search for the constant (`STATIONS`, `GLOSSARY`...).
- `app/js/*.js`: one file per area. Each starts with a one-line comment saying what it does. The ones most jobs touch:
  - `mailpanel.js` "Message Sofia": any `mailto:` link opens a form (message, optional reply address, Send) that posts to `/api/contact`; if it can't send, it keeps the message and offers copy and the email app (also loaded by the website's `index.html` and `help.html`);
  - `flow.js` the shell, page switching and shared helpers (the four tabs Home, Study, Placement, Me; Study's row over Topics, Practice, Stats and Links; the session bar); `store.js` holds `act` (the map every button's `data-a` action is added to); `boot.js` start-up and global listeners (runs last); `route.js` web addresses. `install.js` installing Mess (rail item, iPhone steps, the Today card); `offline.js` the one list of what works offline (also loaded by help.html); `parts.js` the shared parts (list rows, toolbar, empty state, breadcrumbs, ⋯ menu, Related sheet, undo toast; rules in DESIGN.md "Parts").
  - `topics.js` topic pages and the Topics index (Conditions/Drugs/Beyond tabs via `tpick`, `topicGroup` areas: columns on a computer, folds on a phone); `story.js` stories, guess-first questions, gaps and source credits; `steps.js` each story step's own cards and questions ("Test me on this", "Needs review", "Open in topic" from a question; answers in `db.itemLog`); `inpractice.js` In practice pages; `curricula.js` the curriculum views (written items only until `curall`).
  - `practice.js` questions, OSCE, prescribing; `today.js`; `stats.js`; `placement.js`; `profile.js`.
  - `pets.js` the study buddy (six pixel pets drawn in code: Lub, Zip, Nox can be picked; Vee, Mito, Rollo (key pip) show as grey ? in Me until found: `PET_FIND`, `petFindCheck` on Home and Me, `petDid('set')` from practice.js; a saved Vee is kept; sprites are copied from build-app/pets/pixel.html; moods idle/hello/ask/cheer/sleep only, the corner buddy that replaces the ? when one is picked, tucking away when idle, Me's buddy row; `db.pet`); `intro.js` first open and setup v10 (`SETUP`: buddy with its card, glimpse + iris, name and picks in the buddy's voice `PET_VOICE`, tour offer, optional extras `sbExtras()`; the corner buddy is hidden during setup and the tour except its own stop); `tour.js` "Show me around" over the real app (6 basic stops, bonus offer, 6 more, a map; Skip and Escape on every stop; one joke per stop in the buddy's voice, `TOUR_J`; the map's Start studying opens the extras the first time) and the buddy chat's Show me around / Where is…? (no AI) / Tuck me away. Day-one Home (`dayOne()` in today.js) shows only Find a topic and Start here.
  - `petknow.js` the buddy gets to know you (pets-brief part 13): what it remembers (`db.petMem`, shown in Me with Forget), its one line on Home (welcome back, exam plan: `petHome`), the next step after a set (`petSetEnd`), How chatty, and its lines (`PET_SAY`); it never speaks during a question; test `tests/pet-knows.test.js`
  - `petgame.js` Beat runner (pets-brief 11b): the small game offered from the loading buddy (`petWait` in `pets.js`) on a long wait; `petGameOpen`, `pgStep`, state `PG`; nothing saved, never starts by itself.
  - `petfocus.js` the focus timer (pets-brief 11e/11g): a candle on the buddy's desk, opened from the buddy's chat (`pfOpen`); state `PF` in memory, settings in `db.pet.focus`; `pfTick`, `pfAway`.
  - `petremind.js` reminders from the buddy (pets-brief 11h): off until picked; settings in `db.pet.remind`; `prDue` feeds the Home card (`petHome` in `petknow.js`), `prIcs` builds the weekly calendar file, `prRow` is the row in Me.
  - `oncall.js` On call, a short shift on a ward (claude/on-call-brief.md parts 1, 2, 4): a Practice mode shown only when a topic has agreed questions (`ocOn`); one-visit beds from `itemsOf`, a miss comes back once, answers through `itemLogged`; shift in `ui.oc`, last size and topics in `db.oncall`. No chains until a checked chain file exists.
  - `ai.js` every AI provider and the ? panel; `grounding.js` Mess's open points for a question (`askPoints`: the open story step, then EVIDENCE rows, never draft notes), the two Ask prompts, and `parseAsk` (the checks on an AI answer: quote word for word, numbers, doses); `askai.js` Ask in the buddy's chat on a topic page: the answer card, the no-key links, the buddy's lines (`ASK_SAY`), kept answers (`db.aiAnswers`, the "AI answers, not checked" fold) and the topic's Ask box (`topicChat`).
  - `store.js` saving and loading; `safety.js` escaping and checks; `intake.js` every file, paste and pack comes in here; `packs.js`; `import.js`.
- `app/assets/`:
  - ⚠ `topics.js` (29 KB): every topic, drug and In practice item as `Name|also called|area|links|drugs` rows. `node tools/peek.mjs topic "Name"`, `node tools/peek.mjs list drugs`.
  - ⚠ `stories.js` (74 KB): every story. `node tools/peek.mjs story "Name" --outline`. Built ones sit between `// built:<topic>` markers: never edit those, edit the topic's `story.json`.
  - ⚠ `notes.js` (55 KB): short notes per topic. `node tools/peek.mjs notes "Name"`.
  - `items.js`: Mess-made cards and questions, agreed items only, by topic (`const ITEMS`), as in `content/open/<topic>/questions.json` and `cards.json`, but each question's options in the order students see (`order()` in `check-questions.mjs`), with `order: "students"` on the topic (no flag, no questions shown). Written by `tools/build-items.mjs`. Read by `steps.js`.
  - `evidence.js` (190 KB, generated by `tools/build-evidence.mjs`): the topic chat's statements, **from open sources only**: rows of `content/open/*/statements.csv` that two checkers who are not the writer confirmed. `node tools/peek.mjs evidence "Name"`.
  - `frozen.js`: **comments only** since 26 Nov 2026 (NICE's reply). The frozen stories, notes and calculators are in `private/frozen/`, never served. `tools/check-rights.mjs` fails if anything goes back in.
  - `frozen-marks.js`: fingerprints of the old notes, no text. `self.MESS_FROZEN_MARKS = {v:2, run:5, minLine:6, lines, runs}`; `lines` and `runs` are sorted 8-hex-digit FNV-1a hashes run together. `lines`: each old string or sentence of 6+ words; `runs`: words 1-5, 6-10 … of each (never overlapping, so it can't be turned back into text). Generated by `tools/frozen-marks.mjs` (norm, hash and `marksFor` are exported there; the app must match them); never edit by hand. To check a student's text: hash every line/sentence and every 5 words in a row (all offsets); a line hit or 2+ different run hits means a copy.
  - `curricula.js`: curriculum maps (the GMC content map and schools).
  - ⚠ Vendor files, never open: `mermaid.min.js`, `sql-asm.js`, `pdf*.js`, `jszip.min.js`, `fzstd.js`, `rough.js`, `ts-fsrs.js`.

## The website (repo root)
- `index.html` the home page (direction B, 6 Dec 2026: no clinical content, no screenshots; `tests/front-page.test.js` holds its rules), `help.html` Help (Start here, install and AI open, the rest folded; `app/js/help-page.js` puts your device's install steps first and opens a folded section a link points at; `tests/help-page.test.js` holds its rules), `site.css`, `site-visits.js` (visit counting, website only), `home.js` (the front page's "Mess knows ___" screens, which take turns; still with reduced motion). Fonts for the site and the app are self-hosted in `app/fonts/`. The home page's try-it box and hub demo were removed on 27 Nov 2026 (they told the old COPD story); bring a demo back only from agreed open statements.
- `_headers`, `wrangler.jsonc`: Cloudflare settings.
- `worker/index.js`: the site's only server code. `POST /api/contact` emails a message from the form to Sofia (the `CONTACT` email sender in `wrangler.jsonc`; the destination is the `CONTACT_TO` Secret in the Cloudflare dashboard). Every other request goes to the files. Kept off the public site by `.assetsignore`. Test: `tests/contact-form.test.js`.

## Content (`content/`)
- **`content/README.md` is the one place for how statements are written, checked and built into stories.** Open it for any content job.
- `private/frozen/` (never served, in `.assetsignore`): everything the site served that was made from NICE, BTS, SIGN or GOLD, taken off on 26 Nov 2026: `app/assets/frozen.js` and `evidence.js` as they were, the COPD and AF packs, the old `site-demo.html`, the website's old screenshots. **No model reads these.** `tools/frozen-text.mjs` uses them as the scan's reference.
- `content/rights.json`: the rights register (which sources a model may read). `rights-frozen.json`: what existed when NICE, BTS, SIGN and GOLD were frozen.
- `content/open/<topic>/`: statements from open sources (`statements.csv`), checks (`factcheck.*.csv`, `consensus.csv`), `coverage.md`, `story-plan.md`, `story.json`. Current: `hypertension/`.
- `content/open/link-log.csv` and `link-targets-missing.md` (generated by `tools/link-log.mjs`, after `build-evidence.mjs`): every agreed row that names another condition (from, to, kind by rule, row, quote), and the linked topics Mess hasn't written, most-linked first. For Paths (`claude/chapters-plan.md`). `tests/link-log.test.js` fails when it is out of date.
- `content/open-sources/<id>.json`: saved open sources with their licence and credit line. ⚠ large: read a sentence with its address, not the file.
- `content/<area>/<condition>/`: the old guideline claims. **Frozen.** Do not open `content/sources/` or the quote columns of `claims.csv`.
- `content/agents.md`: the briefs for writers and checkers (Brief 2 fact check, Brief 3 story check, Brief 4 questions).
- `content/gmc/`, `content/prescribing/`, `queue.csv`, `guideline-queue.csv`: older planning files.

## Tools (`tools/`, run with node from the repo root)
- Open-source content: `fetch-open.mjs` save a source; `check-open.mjs` build and check statements, write coverage (a statement covering an "Elsewhere in the world" item takes its geography from its line's `| @Region` or its source's `jurisdiction`, never "UK" by default); `build-story.mjs` build a story; `ai-factcheck.mjs` the checkers (Action, API or by hand with `--packet`); `consensus.mjs` what two checkers agreed; `check-factcheck.mjs` a check file is real.
- Rights: `rights.mjs` (shared lookup, wording stamps), `check-rights.mjs` (the gate, runs with the tests).
- Questions: `check-questions.mjs`. Mess-made flashcards: `check-cards.mjs` (a folder's `cards.json`: one question and a short answer a card, each on agreed rows, agreed by two outside checkers like questions; `ai-factcheck --cards` or the Action with `what: cards`). Packs: `check-packs.mjs`. Links: `check-links.mjs`. Evidence: `build-evidence.mjs`. Re-trace an old story to open sources: `retrace.mjs "Topic"` (script text search only; writes `content/open/<topic>/retrace.csv`: section, heading, point number, open sentence address, score; never old wording; kept out of the public copy).
- `peek.mjs`: one entry from a big data file (see ⚠ above).
- `find-open.mjs`: search Europe PMC for CC BY articles, and read a saved source one addressed sentence per line (`show <id>`), with set-aside sentences hidden.
- `pipeline.mjs`: where every open-source topic is in the content pipeline (`status`, `status <topic>` for every gate, `next`, `advance <topic> [--pr n]`). Stage = the first gate a topic fails, from its files; `status.json` in the topic folder keeps the PR, rounds of rewording and planted-fault records. `checklist.mjs` holds the four-groups rule (Confused with, Often missed, Why: 2 to 4 items each; Elsewhere in the world: 1 to 3).
- The old guideline process, paused with the NICE stop: `fill-quotes.mjs`, `dump-recs.mjs`, `quotes-from-recs.mjs` (these three refuse NICE, BTS, SIGN and GOLD in code), `sofia-check.mjs`, `pipeline-status.mjs`, `check-claims.mjs` (still runs on GitHub), `meaning.mjs`.

## Tests (`tests/`)
- `NODE_PATH=$(npm root -g) node tests/run.mjs` runs everything (about 3 minutes). Add `--quiet` for one line per failure plus the count, and `--only <name>` for one test.
- Each `*.test.js` says at the top what it checks. `serve.mjs` serves a folder for a browser test.
- `.github/workflows/tests.yml` runs them on pull requests and main.
