# Deep vein thrombosis from open sources only: record (30 Nov 2026)

Writer: GPT (through Codex, 30 Nov 2026). GPT therefore cannot be a checker here. The statements await two independent checkers through the "Gemini fact check" Action.

This topic follows the open-source writing queue and the hypertension worked example.

## Sources (saved copies in `content/open-sources/`)
| Short name | Source | Licence | Updated |
|---|---|---|---|
| N | NHS website: DVT (deep vein thrombosis) | OGL v3 | 30 Apr 2026 |
| R2 | The clinical application of venous ultrasound in diagnosis and follow-up of lower extremity deep vein thrombosis (DVT): a case-based discussion | CC BY 4.0 | 26 Oct 2023 |
| R3 | A Comprehensive Literature Review on the Management of Distal Deep Vein Thrombosis | CC BY 4.0 | 10 May 2020 |
| R4 | A Comprehensive Review of Risk Factors for Venous Thromboembolism: From Epidemiology to Pathophysiology | CC BY 4.0 | 5 Feb 2023 |

The saved source viewer supplied the titles, licences and dates above.

## What was kept from a model
- Sentences marked as set aside in the saved source viewer were skipped. The writer read the saved sources through `node tools/find-open.mjs show <source-id>`.

## How it was written
- The checklist (`coverage.csv`, 33 items) was written before the saved sources were read.
- Statements are in `statements.src.txt`. Each names where its quote sits in the saved source. The fill command copied the quotes, and the verification command checked them against their addresses.
- Management statements use the NHS page.

## Not covered by anything found
See `coverage.md`. Clinical probability, D-dimer, when to repeat ultrasound and diagnosis where ultrasound access is limited remain uncovered. The statements describe the anatomy of distal DVT and the use of compression in duplex ultrasound, with separate gaps for missed distal DVT and why a thrombosed vein fails to compress.

## Changes after checking
Quote verification passed. Independent checker verdicts are pending.
- 30 Nov 2026: Reworded rows 3, 6, 8, 10, 11, 12, 18 and 20 to match the vein and symptom wording, state the DVT population and recovery context, and preserve the separate risk scenarios and their timing.

- 7 Dec 2026 — GPT (Codex) wrote the story plan, story, questions and cards from the agreed rows, so GPT cannot check them.

Rows added by Claude, 22 Dec 2026: 23-40. Claude wrote these rows and therefore cannot check them.

Sources: A pmc7693569 and T pmc12609676 (saved for this batch), L pmc7286578, U pmc10601227 and R pmc9964264 (already used here). Left out on purpose: score points, D-dimer cut-offs and the gap before a repeat scan (figures); North American grading of distal DVT treatment by age; dosing. Catheter-directed thrombolysis is described by the review for extensive iliofemoral DVT; trials did not show less post-thrombotic syndrome for most proximal DVT, so no row says it prevents it.
