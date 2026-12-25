# Pulmonary embolism from open sources only: record (25 Nov 2026)

Writer: Claude (the unattended content line, 25 Nov 2026). Claude therefore cannot be a checker here. Checkers still to run: two models that are not Claude, through the "Gemini fact check" Action with `condition: content/open/pulmonary-embolism`, or by hand with `--packet` (planted faults are mixed in by the tool).

Level reached: **mapped, first statements written and quote-checked. Nothing is agreed and nothing is in the app.**

## Why this topic
`content/coverage.md` does not exist; `content/open/queue.md` is the ordered list. Its first five rows (atrial fibrillation, atrial flutter, acute coronary syndrome, angina, heart failure) are being written by Codex on `codex/open-atrial-fibrillation`, and Codex takes rows top down. To avoid writing the same topics twice, this line took the last cardiovascular row instead.

## Sources (saved copies in `content/open-sources/`)
| Short name | Source | Licence |
|---|---|---|
| N | NHS website: Pulmonary embolism (updated 15 Oct 2026) | OGL v3 |
| IR | Intermediate-risk pulmonary embolism: a review of contemporary diagnosis, risk stratification and management (2022), pmc9504600 | CC BY 4.0 |
| RS | Risk stratification in patients with acute pulmonary embolism: current evidence and perspectives (2022), pmc9104204 | CC BY 4.0 |
| RV | Pathophysiology of right ventricular failure in acute PE and CTEPH: a pictorial essay (2019), pmc6375098 | CC BY 4.0 |
| VR | A comprehensive review of risk factors for venous thromboembolism (2023), pmc9964264 | CC BY 4.0 |

All five were already saved and in the register. Sources were read only with `node tools/find-open.mjs show`.

## How it was written
- The checklist (`coverage.csv`, 39 items, including the Confused with, Often missed, Why and Elsewhere in the world groups) was written first, before any source was read, from general knowledge of what a finals topic covers. It is one model's list, not a curriculum document.
- 61 statements in `statements.src.txt`; `check-open.mjs --fill` copied every quote, and the check without `--fill` confirms each is word for word.
- Nothing clinical was written from memory.

## Not covered by anything saved
Nothing found: V/Q scanning, recurrence, how PE differs from a heart attack, pneumonia or pneumothorax, looking for cancer after an unprovoked clot, older people and inpatients, why D-dimer is sensitive but not specific, and PE where scanning is scarce.
Thin: the saved reviews are about risk and treatment, so diagnosis (Wells score, D-dimer, CTPA as the diagnostic test, ECG, chest X-ray, blood gases), DOAC versus warfarin, length of treatment beyond "at least 3 months", and pregnancy have at most a partial statement. These should link to the guideline.
Next source to find: a CC BY review of PE diagnosis on Europe PMC. `find-open.mjs search` got "503 Service Unavailable" from Europe PMC on 25 Nov, so none was searched for or saved.

## Reworded on 30 Nov 2026 (writer: Claude, BUILD chat)
Rows 3, 7–11, 13–22, 27, 30, 36, 37, 40, 45, 48, 49 and 53 were disputed by Gemini and/or Qwen and are reworded from their own quotes: the quote widened (same source) to the heading or sentence that names the condition, the source's own terms kept (PE, VTE, FVL), and dropped conditions put back. Claude did not check them; Gemini and Qwen reread them.

- 7 Dec 2026 — GPT (Codex) wrote the story plan, story, questions and cards from the agreed rows, so GPT cannot check them.

## Added on 22 Dec 2026 (writer: Claude, BUILD chat)
Rows 63-65: what makes a PE high risk, without the blood pressure and heart rate cut-offs. Rows 29-31 say the same with the figures and stay held, because no second source has been found for them. Claude cannot check these rows; they await two other model families.
