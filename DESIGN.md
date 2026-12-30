# How Mess looks and behaves

Every screen should feel like the same calm, careful app. `tests/ui-audit.test.js` checks the rules marked ✓ automatically on every page, pop-up and mode, on a phone and a computer. Run it with the other tests (`node tests/run.mjs`).

## Principles
1. **The most useful thing goes at the top.** One primary action per screen (`btn pri`); everything else is secondary.
2. **Fold away anything not needed,** behind a labelled fold ("More ▾"). Inside a story the fold is a small plus with no words (`plusSum` in story.js): the words are its screen reader label (Sofia, 23 Dec 2026). A help for remembering a point (`learnTag`) is the exception: it sits open right under its own point, two lines with a plus for the rest, and is never a count or a bar at the top (Sofia, 23 Dec 2026). Never show extras all at once.
3. **It must be obvious where things are:** labelled buttons, never a bare icon unless it has an aria-label and a title. ✓
4. **Everything shown works.** If it can't, remove it. ✓ (every `data-a` has an action; no buttons without an action)
5. **Say it plainly.** Labels say what happens: "Bring in your notes", not "Submit", "OK" or "Click here". ✓
6. **Each action appears once per screen,** unless it's a row in a list. ✓ (flagged to look at)
7. **Hard to use wrong** (Sofia, 19 Dec: "applied to everything"). Assume a tired first-timer on a phone:
   - Anything you can tap looks tappable and says what it does ("Show me ↓", not a grey arrow). Phones have no hover, so nothing important is hover-only.
   - Every tap answers at once: it presses in, opens or moves. If the main way can fail (a smooth scroll that an in-app viewer ignores, a script that didn't load), there's a plain fallback that still gets you there.
   - You always know where you are and how to get back: step numbers, a "you are here" mark, and a clear way out of every screen.
   - Undo beats "Are you sure?". Anything that can't be undone needs a hold or a confirm.
   - Hidden things (easter eggs) are extras. Nothing you need is hidden.
   - Test it on a real phone path (touch, not just mouse), in a narrow viewer, before showing it.
8. **Built to last.** Nothing spins for ever, loses work or slows Mess's opening: the finish list is in `.agents/skills/feature-teardown/SKILL.md`, section 5. ✓ (time limits, size budget, old saves)

## Components (use these, don't invent new ones)
| Need | Use |
|---|---|
| Main action | `button.btn.pri` |
| Other actions | `button.btn` (`.sm` in tight spots) |
| A light action inside text | `button.tlink` |
| A menu of extra actions | `details.dd > summary.btn` with a `.ddmenu` of `role="menuitem"` buttons, each with a `<b>` title and a `<small>` line saying what it does |
| A fold inside a page | `details.dd.ddinline > summary.tlink` ending in ▾ |
| Pick one of a few | `button.seg` (`.on` for the current one). Not picked yet is a soft fill with no outline, so it never makes a box inside a box |
| A setting | Its label says what changes ("Turn Zip off", not "Turn off"), and what is on now shows as picked, a student's own colour too |
| Small text | 12 px at least; only the tab bars, hour marks and door signs go smaller |
| Topic and drug chips | `button.tag` |
| Text inputs and dropdowns | `.f`. Never a browser-default `<select>` ✓ |
| A card | `.card`, or `.sstep` in stories |
| A pop-up box | `.overlay` > `.mbox.ibox` with an `.ihead` and a × close |
| A message after an action | `toast()`. Short, and it says what happened |

- **Sources fold (25 Nov 2026).** No source label after a point, in a table, under a diagram or anywhere in the reading text. Every page that states facts ends with one closed fold, "Sources (n)" (since 6 Dec 2026 a story's last line is small links only: "Sources (n) · How this was checked · Not covered here (n)", each opening its panel under the line; no boxes): first each source once, with the credit line its licence asks for and a link; then a second fold, "Which source each point comes from", step by step. The label, source and exact quote stay in the data and the checks do not change. Never remove the fold to save space, and never put a credit line only on another page: the open licences ask for credit where the words are used. Mono `--t0` is still only for source labels, which now live inside the fold.

## Map and names (30 Nov 2026; Mess moves to this in stages)
- **The condition is the unit.** Everything about a condition hangs off its topic: Story, Notes, Cards, Questions, Cases, Sources. Systems (Cardiovascular, Respiratory, …, My topics) group topics. "Folder" means a topic or a system, nothing else.
- **Topics is where things live; Practice is how you study them.** Anything a student makes is filed in a topic (or Unsorted, with a suggestion). Any session can start from Home, Practice or a topic.
- **Four places and three things that never move (26 Dec 2026, Sofia: "The whole simpler map"):** Home, Learn, Practise, Placement. At the top of every page, in the same spot: Find anything, the Toolbox (a sheet over whatever you are doing: calculators, links, bringing work in, the candle) and You. The sliders symbol always means Make it yours: what shows. How it's going and Games are inside Practise. A question set or OSCE station under way shows a small pill at the top of every other page (`sessBar()`): a progress ring, what it is and how far ("Questions 3 of 5"), a quiet End and a filled Resume. On a computer it is a pill at the left of the page, not a full-width strip, and the rest of the row stays empty; on a phone it spans the row. Its fully rounded ends are the one exception to the 4–8 px corners, like tags; no shadow. Names may change after the card sort. An exam (AKT, CPSA) is a filter, never a place.
- **Same names everywhere:** Cards (not Flashcards), Questions, Story, Notes, Cases, Sources, Related, Unsorted.
- **Nothing pops up by itself.** No pop-up, sheet or nudge opens on load; nudges sit in the page and can be dismissed.

- **Topics list (5 Dec 2026).** "Your topics" chips say what's on each topic ("2 cards · 1 case") and open it at the student's own things. The area row is body systems plus Drugs only; on a phone it is a `.f` picker and nothing lists until an area is picked, so the page fits one screen. "Beyond conditions" is one closed fold under the areas, with its six groups as folds showing a count; unwritten items are muted and marked "Source only".

## Parts (`app/js/parts.js`; use these, don't build lists or toolbars by hand)
| Need | Use | Rules |
|---|---|---|
| A list of folders or things | `pList([pRow({…}), …])` | One row look: icon, name, a short detail line, count, ›. The whole row opens it. Extra actions go in the row's ⋯ menu, never as extra buttons on the row. |
| The buttons above a list | `pBar({ main, add, select, menu })` | Main action on the left (Review, Start), then + New. Select and ⋯ on the right. One main action. |
| An empty list | `pEmpty(line, action, pri)` | One line saying what goes here, and one action. `pri` only if the screen has no other main action. Never a blank box. |
| Where am I | `pCrumb([{t,a,v}, …, {t}])` | One line, under the wip line, on every page below the top level. Phones show only the way up ("‹ Cardiovascular"). Supplements the tabs; never replaces them. |
| Extra actions | `pMenu(name, items)` | The ⋯ button, labelled "More for <name>". Each item has a title and a line saying what it does. Rare or big actions live here (Send to Anki, Rename, Move, Delete). Arrow keys move through it and Escape closes it (for every `dd` menu). |
| What links to this | `pRelated(kind, id)` with a finder in `REL[kind]` | A small "Related (n)" button, shown only when something links. One sheet, grouped by kind (Story, Cards, Questions, Cases, Sources), never a flat list. Tab stays inside it; Escape, × or going Back closes it and focus goes back. |
| After move, rename, delete | `undoToast(said, fn)` | Says what happened, with Undo for 8 seconds (a newer message replaces it). Everything that moves, renames or deletes has undo. |

## Sessions (stage 3)
- **One tap for the usual thing, a builder for the rest.** Home has Due cards, 10 questions on weak spots, and Continue. Practice is the builder: WHAT (due, weak spots, a system, topics, placement cases, everything), HOW (cards, questions, mixed, story then questions, OSCE), HOW MUCH (10, 20, 40, 10 min, 20 min). Extras are folded away. A live count shows what matches; if nothing matches, it says why and offers the nearest thing.
- **It remembers the last setup** and preselects it.
- **The session screen** is one item at a time with ✕, a progress bar and "n of N". The tab bar and ? are hidden. Quit at any time; progress is saved after every answer.
- **The summary** shows the score by kind and what to fix. Each miss links to its Related, with "Make cards from my mistakes" and "Do the misses again". No streaks, points or mastery claims.

## Look
- **Colours** only from the theme variables: `--bg`, `--surface`, `--line`, `--text`, `--muted`, `--acc`, `--on`, `--soft`. No hard-coded blues, and no browser-default link colours. ✓
- **Looks** (Me > Colours, 6 Dec): a tile per look, picked straight away. The sidebar and the phone's tab bar wear `--acc` unless the student picks Plain. A new look goes in `THEMES` (bolder ones are added in `profile.js`) and must pass `tests/colours.test.js`.
- **Icons:** Lucide (ISC), stroke 1.75, 22–24 px.
- **Type (30 Dec 2026, Sofia: "Clean (Outfit)"):** Outfit for headings and text (the website keeps Bricolage Grotesque and Geist), Geist Mono for times and numbers.
- **Corners (box kit, 15 Dec 2026):** controls 12 px (`--r-ctl`), cards and lists 14 px (`--r-card`), sheets 22 px (`--r-sheet`), chips and search fully round. Every box in styles.css uses these (24 Dec; `tests/box-corners.test.js`). A box with a coloured left edge is square on that side. Whole-pixel font sizes only.
- **Box kit (15 Dec 2026, spec knowledge/claude/boxes-consistent.md):** every pop-up is one sheet (`.overlay > .mbox`: bottom sheet on phones, centred on a computer) whose header is the dotted band (`.ihead`) with a round ×. Boxes that float without covering the page (buddy chat, Toolbox, calculators, tour) and the Message Sofia form share its corner, shadow and header band. One filled `pri` button per screen; every other `.btn` is soft (`--tint` fill, `--acc` text, no border); no outlined buttons. Picked = `--soft` fill, `--text` words + `--ring`, from the one "Picked, everywhere" rule in styles.css (add a new picker to that list), never a dark border. `--tint`, `--tint2`, `--ring` come from `--acc`, so every look gets them. Each box may have ONE signature detail that does a job.
- **Shadows:** soft, only on things that float (pop-ups, sheets, the ? button).
- **Capital letters** at the start of labels; no full stops on button labels.

## Phones (under 760 px)
- **Navigation:** a bottom bar (Home, Learn, Practise, Placement); no side rail.
- **Tap targets** are at least 34 px. ✓ (anything under 32 px is flagged)
- **No sideways scrolling,** neither of the page nor of boxes inside it. ✓ Use a dropdown or a vertical layout instead (e.g. the day timeline goes vertical on phones).
- **No small scroll boxes inside the page** unless they're meant to scroll (chat, menus). ✓ (flagged to look at)
- **Leave room for the bottom bar:** pages pad the bottom; floating things sit above the bar and the iPhone home indicator.
- **No customising toolbars** (highlighters, reading style) on phones. Customise on a computer; the results still show.

## Words
- UK spelling. Short sentences. Say what something does and what happens next.
- Be honest about status: "not written yet", "Draft written by AI", "Needs the AI".
- Never claim to beat a better free tool; point to it.

## The website (index.html, help.html, site.css)
The home page follows these so nothing is placed by eye. The values live at the top of `site.css`.
- **One edge.** The top bar, every section and the footer share the same left and right edge (`--edge`, 1180 px wide). Text starts on that edge; nothing is nudged in or out.
- **One box.** White, 12 px corners (`--r`), 24 px inside (16 px on phones), no shadow. Controls inside a box (buttons, options, rows) use 6 px (`--rc`). Pills are fully round. The question card is the only box with the yellow offset.
- **Spaces** come from 8, 16, 24 and 40 px, with `--sec` between sections and `--gap` between two columns. Boxes in a row share their top and bottom edges, and a box that swaps its contents keeps its height.
- **Only paper tilts:** the scraps and the handwriting. Everything else is square to the page.
- **Type:** Outfit for headings and everything else, including times and numbers (tabular). Mono only for source labels.
- **A link shows the way back.** When you follow a link from one topic to another, the page you land on picks out the link back in yellow and opens the fold it sits in. Where that link is below the first screen (a phone), the page also says where you came from under its title. It lasts until you go somewhere else.
- **The ? closes when you click away.** A click or tap outside the panel, or Escape, closes it. The click still does its job.
- **Movement means something.** The full stop runs along the name and lands; the highlights heading changes with its screen. Anything that moves by itself stops when you take over, and nothing moves with reduced motion on.
- **Words:** short, plain, a bit of wit. The joke is always the mess.
- **Type scale.** Sizes come only from the tokens at the top of `site.css`: `--t0` 12.5 px (mono source labels and counts), `--t1` 14 px (keys and footnotes), `--t2` 15 px (small text, pills, captions), `--t3` 17 px (body), `--t4` and `--t5` (lead paragraphs), and `--d1`…`--d6` for headings, largest to smallest. Weights are 400 for text, 500 for small labels, 600 for strong labels and buttons, 700 for headings. Times and numbers are Outfit with tabular figures, not mono.
- **Pills** take the page background inside a white box and the white surface on the page itself, so they always read as raised off what's behind them.
